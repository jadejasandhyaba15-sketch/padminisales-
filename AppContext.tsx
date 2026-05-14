
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Bill, Employee, ChatMessage } from '../types';
import { generateAutoBill, generateSmartChatSequence } from '../utils/generators';
import { COMMISSION_RATES } from '../constants';

export interface TypingInfo {
  name: string;
  isEmployee: boolean;
  channel: string;
}

// Interface to store totals of deleted bills
interface ArchivedStats {
  revenue: number;
  sandhiya: number;
  pathan: number;
}

interface AppContextType {
  bills: Bill[];
  employees: Employee[];
  messages: ChatMessage[];
  addBill: (bill: Bill) => void;
  addEmployee: (employee: Employee) => void;
  updateEmployee: (employee: Employee) => void;
  addMessage: (msg: ChatMessage) => void;
  markBillAsVerified: (billId: string) => void; 
  totalRevenue: number;
  totalSandhiyaTax: number;
  totalPathanTax: number;
  typingUsers: { [key: string]: TypingInfo | null };
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  isOnline: boolean; // New State
  departmentMap: Record<string, string>;
  updateDepartmentMap: (newMap: Record<string, string>) => void;
  archivedBills: Bill[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Timer Configurations for Bill Generation
const TIMERS = [
  { interval: 25000, min: 10000, max: 100000 },          // Fast small orders
  { interval: 40000, min: 100000, max: 1000000 },        
  { interval: 60000, min: 1000000, max: 3000000 },       
  { interval: 90000, min: 3000000, max: 6000000 },      
  { interval: 120000, min: 6000000, max: 10000000 },
  // NEW: Room 260 High Value (1Cr - 4Cr) every ~4 minutes (240000ms)
  { interval: 240000, min: 10000000, max: 40000000 }
];

// Helper to safely parse JSON from localStorage
const loadFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    console.warn(`Error loading ${key} from storage`, error);
    return fallback;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- PERSISTENT STATE INITIALIZATION ---
  const [bills, setBills] = useState<Bill[]>(() => loadFromStorage('sandhiya_bills', []));
  const [employees, setEmployees] = useState<Employee[]>(() => loadFromStorage('sandhiya_employees', []));
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadFromStorage('sandhiya_messages', []));
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadFromStorage('sandhiya_theme', 'dark'));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [departmentMap, setDepartmentMap] = useState<Record<string, string>>(() => loadFromStorage('sandhiya_department_map', {
    '210': 'Finance Department',
    '340': 'Counter Sales',
    '450': 'VIP Lounge',
    '260': 'High Value / Broker'
  }));
  
  // Archived Stats: Stores total amounts of deleted bills
  const [archivedStats, setArchivedStats] = useState<ArchivedStats>(() => loadFromStorage('sandhiya_archived_stats', { revenue: 0, sandhiya: 0, pathan: 0 }));
  const [archivedBills, setArchivedBills] = useState<Bill[]>(() => loadFromStorage('sandhiya_archived_bills', []));


  // Network Status
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  const [typingUsers, setTypingUsers] = useState<{ [key: string]: TypingInfo | null }>({});

  // Queue State: Room ID -> Array of Bills waiting to be processed
  const [roomQueues, setRoomQueues] = useState<Record<string, Bill[]>>({});
  // Busy State: Room ID -> boolean (is currently playing a chat sequence)
  const [roomBusy, setRoomBusy] = useState<Record<string, boolean>>({});

  const employeesRef = useRef(employees);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isOnlineRef = useRef(isOnline); // Ref to access current online state inside intervals
  
  // Update refs
  useEffect(() => {
    employeesRef.current = employees;
  }, [employees]);

  useEffect(() => {
    isOnlineRef.current = isOnline;
  }, [isOnline]);

  // --- NETWORK LISTENERS ---
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  // --- PERSISTENCE EFFECTS (SAVE ON CHANGE) ---
  useEffect(() => {
    localStorage.setItem('sandhiya_bills', JSON.stringify(bills));
  }, [bills]);

  useEffect(() => {
    localStorage.setItem('sandhiya_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('sandhiya_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('sandhiya_archived_stats', JSON.stringify(archivedStats));
  }, [archivedStats]);

  useEffect(() => {
    localStorage.setItem('sandhiya_theme', JSON.stringify(theme));
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('sandhiya_department_map', JSON.stringify(departmentMap));
  }, [departmentMap]);

  useEffect(() => {
    localStorage.setItem('sandhiya_archived_bills', JSON.stringify(archivedBills));
  }, [archivedBills]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const login = useCallback((password: string) => {
    return true;
  }, []);

  // Revenue sums up ALL verified bills (Active + Archived)
  const verifiedBills = bills.filter(bill => bill.status === 'Verified');
  const totalRevenue = archivedStats.revenue + verifiedBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
  const totalSandhiyaTax = archivedStats.sandhiya + verifiedBills.reduce((sum, bill) => sum + (bill.sandhiyaTax || 0), 0);
  const totalPathanTax = archivedStats.pathan + verifiedBills.reduce((sum, bill) => sum + (bill.pathanTax || 0), 0);

  const addBill = useCallback((bill: Bill) => {
    setBills(prev => [bill, ...prev]);
    // Also add to queue logic to trigger chat automation for manual bills
    // Only queue if it's in 'Verifying' state
    if (bill.status === 'Verifying') {
        setRoomQueues(prev => ({
            ...prev,
            [bill.assignedRoom]: [...(prev[bill.assignedRoom] || []), bill]
        }));
    }
  }, []);

  const addEmployee = useCallback((employee: Employee) => {
    // Initialize stats to 0 for new employees
    // Default isOnline to true for new employees
    const empWithStats = { ...employee, billsProcessed: 0, totalCommission: 0, isOnline: true };
    setEmployees(prev => [...prev, empWithStats]);
  }, []);

  const updateEmployee = useCallback((updatedEmployee: Employee) => {
    setEmployees(prev => prev.map(emp => emp.id === updatedEmployee.id ? updatedEmployee : emp));
  }, []);

  const addMessage = useCallback((msg: ChatMessage) => {
    setMessages(prev => [...prev, msg]);
  }, []);

  // Mark verified and set timestamp
  const markBillAsVerified = useCallback((billId: string) => {
      setBills(prev => {
          let targetBill: Bill | undefined;
          const newBills = prev.map(bill => {
              if (bill.id === billId) {
                  targetBill = bill;
                  return { ...bill, status: 'Verified' as const, verifiedTimestamp: Date.now() };
              }
              return bill;
          });
          
          if (targetBill) {
              setEmployees(emps => emps.map(emp => {
                  if ((targetBill!.assignedEmployeeId && emp.id === targetBill!.assignedEmployeeId) || (!targetBill!.assignedEmployeeId && emp.roomNumber === targetBill!.assignedRoom)) {
                      const comm = emp.commissionAmount !== undefined 
                         ? emp.commissionAmount 
                         : (COMMISSION_RATES[emp.role] || COMMISSION_RATES["Employee"] || 1430);
                      return { 
                          ...emp, 
                          billsProcessed: (emp.billsProcessed || 0) + 1,
                          totalCommission: (emp.totalCommission || 0) + comm
                      };
                  }
                  return emp;
              }));
          }
          return newBills;
      });
  }, []);

  const setTypingForChannel = useCallback((channel: string, info: TypingInfo | null) => {
      setTypingUsers(prev => ({ ...prev, [channel]: info }));
  }, []);

  const updateDepartmentMap = useCallback((newMap: Record<string, string>) => {
      setDepartmentMap(newMap);
  }, []);

  const clearMessagesForChannel = useCallback((channel: string) => {
      setMessages(prev => prev.filter(msg => msg.channel !== channel));
  }, []);

  // --- AUTO DELETE LOGIC ---
  // Checks every 30 seconds for bills verified > 40 minutes ago
  useEffect(() => {
      const interval = setInterval(() => {
          const now = Date.now();
          const TIME_LIMIT = 40 * 60 * 1000; // 40 minutes

          setBills(currentBills => {
              // Find bills that are verified and older than 40 mins
              const billsToRemove = currentBills.filter(b => 
                  b.status === 'Verified' && 
                  b.verifiedTimestamp && 
                  (now - b.verifiedTimestamp >= TIME_LIMIT)
              );

              if (billsToRemove.length > 0) {
                  // Calculate totals of deleting bills
                  const statsToAdd = billsToRemove.reduce((acc, b) => ({
                      revenue: acc.revenue + b.totalAmount,
                      sandhiya: acc.sandhiya + b.sandhiyaTax,
                      pathan: acc.pathan + b.pathanTax
                  }), { revenue: 0, sandhiya: 0, pathan: 0 });

                  // Update archived stats (side-effect in setter is safe here for this scale)
                  setArchivedStats(prev => ({
                      revenue: prev.revenue + statsToAdd.revenue,
                      sandhiya: prev.sandhiya + statsToAdd.sandhiya,
                      pathan: prev.pathan + statsToAdd.pathan
                  }));
                  
                  setArchivedBills(prev => loadFromStorage('sandhiya_archived_bills', prev).concat(billsToRemove));

                  // Remove bills from main list
                  return currentBills.filter(b => !billsToRemove.includes(b));
              }
              return currentBills;
          });
      }, 30000);

      return () => clearInterval(interval);
  }, []);


  // --- 1. Bill Generation (Producer) ---
  useEffect(() => {
    let isMounted = true;
    const intervalIds: ReturnType<typeof setInterval>[] = [];

    const generateAndQueueBill = (config: typeof TIMERS[0]) => {
         // Strict Check: Must be Online to generate bills
         if (!isMounted || !isOnlineRef.current || employeesRef.current.length === 0) return;

         // FILTER ACTIVE EMPLOYEES: Only consider employees who are isOnline: true
         // If isOnline is undefined (legacy), treat as true
         const activeEmployees = employeesRef.current.filter(e => e.isOnline !== false);
         if (activeEmployees.length === 0) return; // Stop if no one is active

         // Generate Bill
         const newBill = generateAutoBill(config.min, config.max);
         
         // Assign Room logic
         let assignedEmp: Employee | undefined;
         
         // Room 260 Specific Assignment for High Value (1Cr+)
         if (newBill.assignedRoom === "260") {
             // For Room 260, check if the specific employee is active
             assignedEmp = activeEmployees.find(e => e.roomNumber === "260");
             
             // If Room 260 employee is INACTIVE, we skip generating this high value bill
             if (!assignedEmp) return; 

             // Ensure Room 260 exists on bill even if emp not found (fallback)
             newBill.assignedRoom = "260";
         } 
         else if (newBill.receiverName === "Self (Cash)") {
             newBill.assignedRoom = "340";
             assignedEmp = activeEmployees.find(e => e.roomNumber === "340") || activeEmployees[0]; // Any active can theoretically handle, usually specific logic, but defaulting to first active
         } else {
             // Pick a RANDOM ACTIVE employee
             assignedEmp = activeEmployees[Math.floor(Math.random() * activeEmployees.length)];
             newBill.assignedRoom = assignedEmp.roomNumber || "101";
         }
         
         // Double check assignment success
         if (!assignedEmp) return;
         
         newBill.assignedEmployeeId = assignedEmp.id;

         // Add to Global Bills List (For Revenue)
         setBills(prev => [newBill, ...prev]);

         // Add to Queue for that Room
         setRoomQueues(prev => ({
             ...prev,
             [newBill.assignedRoom]: [...(prev[newBill.assignedRoom] || []), newBill]
         }));
    };

    TIMERS.forEach(config => {
        const initialDelay = Math.random() * 5000;
        const t = setTimeout(() => {
             generateAndQueueBill(config); 
             const interval = setInterval(() => generateAndQueueBill(config), config.interval);
             intervalIds.push(interval);
        }, initialDelay);
        timeoutsRef.current.push(t);
    });

    return () => {
      isMounted = false;
      intervalIds.forEach(clearInterval);
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  // --- 2. Queue Processor (Consumer) ---
  // Watches roomQueues and roomBusy states to process bills sequentially per room
  useEffect(() => {
    const processQueues = () => {
        // Strict Check: Must be Online to process chats
        if (!isOnlineRef.current) return;

        // Iterate over all rooms pending in queues
        Object.keys(roomQueues).forEach(roomId => {
            // If room is busy, skip
            if (roomBusy[roomId]) return;

            // If queue empty, skip
            const queue = roomQueues[roomId];
            if (!queue || queue.length === 0) return;

            // -- START PROCESSING --
            
            // 2. Find Assigned Employee
            const assignedEmp = employeesRef.current.find(e => e.roomNumber === roomId);
            const financeEmp = employeesRef.current.find(e => e.roomNumber === '210');
            const docVerifierEmp = employeesRef.current.find(e => e.roomNumber === '115');
            
            if (!assignedEmp || assignedEmp.isOnline === false) {
                 // Do not process this room if no employee is assigned or employee is offline
                 // Just clear the busy flag so it can retry later
                 setRoomBusy(prev => ({ ...prev, [roomId]: false }));
                 return;
            }

            // 1. Mark Room Busy & Pop Bill
            setRoomBusy(prev => ({ ...prev, [roomId]: true }));
            const billToProcess = queue[0];
            
            // Remove from queue immediately so we don't process it again
            setRoomQueues(prev => ({
                ...prev,
                [roomId]: prev[roomId].slice(1)
            }));

            // 3. Generate Chat Sequence
            const chatSequence = generateSmartChatSequence(
                 billToProcess, 
                 assignedEmp.id, 
                 assignedEmp.name, 
                 roomId,
                 financeEmp?.name || "Finance Manager",
                 docVerifierEmp?.name || "Doc Verifier",
                 docVerifierEmp?.id || "doc-verifier-115"
            );

            // 3. Play Chat Sequence
            let maxDelay = 0;
            
            chatSequence.forEach(msg => {
                const delay = msg.timestamp;
                if (delay > maxDelay) maxDelay = delay;

                // Typing Indicator
                const typingStart = Math.max(0, delay - 2000);
                const t1 = setTimeout(() => {
                     // Check online status before showing typing
                     if(!isOnlineRef.current) return;
                     
                     // FIXED: Use msg.channel instead of roomId to ensure typing shows in correct room
                     // This prevents Finance (210) typing from showing up in Sales Room (e.g. 101)
                     setTypingForChannel(msg.channel, { 
                        name: msg.senderName, 
                        isEmployee: msg.isEmployee, 
                        channel: msg.channel 
                    });
                }, typingStart);
                timeoutsRef.current.push(t1);

                // Add Message
                const t2 = setTimeout(() => {
                    // Check online status before adding message
                    if(!isOnlineRef.current) return;

                    // FIXED: Clear typing for the specific channel of the message
                    setTypingForChannel(msg.channel, null);
                    addMessage({ ...msg, timestamp: Date.now() });

                    // Verification Hook
                    if (msg.messageType === 'finance_approval' && msg.metadata?.billId) {
                        markBillAsVerified(msg.metadata.billId);
                    }
                }, delay);
                timeoutsRef.current.push(t2);
            });

            // 4. End Sequence: Delete Chat -> Round Anim -> Next Order Text -> Free Room
            const cleanupDelay = maxDelay + 4000; // Wait 4s after last message (Transaction Closed)

            const tCleanup = setTimeout(() => {
                if(!isOnlineRef.current) {
                    setRoomBusy(prev => ({ ...prev, [roomId]: false }));
                    return;
                }

                // A. Delete Chat Messages
                clearMessagesForChannel(roomId);
                // Also clear Finance channel messages related to this bill if needed, 
                // but usually we keep Finance logs or clear them separately. 
                // For now, let's keep Finance clean, we can clear 210 as well, but that might wipe other concurrent verifications.
                // Better to leave 210 history or handle it more complexly. 
                // For this app, simply clearing the Sales Room (customer facing) is priority.

                // B. Add "Round" Loader Animation
                const loaderId = `loader-${Date.now()}`;
                addMessage({
                    id: loaderId,
                    channel: roomId,
                    senderId: 'system',
                    senderName: 'System',
                    text: 'Processing...',
                    timestamp: Date.now(),
                    isEmployee: false,
                    messageType: 'round_loader'
                });

                // C. After 3s, Remove Loader & Show "Next Order Hire"
                const tNextOrder = setTimeout(() => {
                    if(!isOnlineRef.current) return;
                    // Clear loader (by clearing channel again is safest/easiest)
                    clearMessagesForChannel(roomId);

                    const nextOrderId = `next-${Date.now()}`;
                    addMessage({
                        id: nextOrderId,
                        channel: roomId,
                        senderId: 'system',
                        senderName: 'System',
                        text: 'Next Order Hire',
                        timestamp: Date.now(),
                        isEmployee: false,
                        messageType: 'next_order_hire'
                    });

                    // D. After 3s, Clear "Next Order" & Free Room
                    const tFreeRoom = setTimeout(() => {
                        clearMessagesForChannel(roomId);
                        setRoomBusy(prev => ({ ...prev, [roomId]: false }));
                    }, 3000);
                    timeoutsRef.current.push(tFreeRoom);

                }, 3000);
                timeoutsRef.current.push(tNextOrder);

            }, cleanupDelay);
            timeoutsRef.current.push(tCleanup);
        });
    };

    // Run processor every 1s (polling queues)
    const interval = setInterval(processQueues, 1000);
    return () => clearInterval(interval);

  }, [roomQueues, roomBusy, employees]); // Dependencies

  return (
    <AppContext.Provider value={{ bills, employees, messages, addBill, addEmployee, updateEmployee, addMessage, markBillAsVerified, totalRevenue, totalSandhiyaTax, totalPathanTax, typingUsers, theme, toggleTheme, isAuthenticated, login, isOnline, departmentMap, updateDepartmentMap, archivedBills }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
