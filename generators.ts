
import { Bill, Product, CommunityType, ChatMessage, Employee } from '../types';
import { 
  SANDHIYA_TAX_AMOUNT, 
  PATHAN_TAX_AMOUNT,
  DALALI_FEE,
  LEUVA_SURNAMES,
  KADVA_SURNAMES,
  DARBAR_SURNAMES,
  MODERN_GIRL_NAMES,
  TRADITIONAL_WOMEN_NAMES,
  SWAMINARAYAN_WOMEN_NAMES,
  DARBAR_WOMEN_NAMES,
  DARBAR_MEN_NAMES,
  PATEL_MEN_NAMES,
  MODERN_BOY_NAMES,
  PRODUCT_NAMES, 
  SURAT_AREAS,
  SURAT_SOCIETIES,
  SURAT_LANDMARKS,
  MUSLIM_NAMES,
  MUSLIM_SURNAMES,
  MH_SURNAMES,
  MH_WOMEN_NAMES,
  BLR_SURNAMES,
  BLR_WOMEN_NAMES,
  DELHI_SURNAMES,
  DELHI_WOMEN_NAMES,
  HR_SURNAMES,
  HR_WOMEN_NAMES
} from '../constants';

export const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const generateSuratAddress = () => {
  const buildingNo = getRandomInt(1, 500);
  const buildingBlock = String.fromCharCode(65 + getRandomInt(0, 5)); // A, B, C, D, E
  const society = SURAT_SOCIETIES[getRandomInt(0, SURAT_SOCIETIES.length - 1)];
  const landmark = SURAT_LANDMARKS[getRandomInt(0, SURAT_LANDMARKS.length - 1)];
  const area = SURAT_AREAS[getRandomInt(0, SURAT_AREAS.length - 1)];
  return `${buildingBlock}-${buildingNo}, ${society}, ${landmark}, ${area}, Surat`;
};

// Helper for Specific Muslim Format for Room 260
const generateMuslimName = () => {
    const surname = MUSLIM_SURNAMES[getRandomInt(0, MUSLIM_SURNAMES.length - 1)];
    const name = MUSLIM_NAMES[getRandomInt(0, MUSLIM_NAMES.length - 1)];
    // Format: Surname + Name + Bhai (e.g., Sheikh Abdulbhai)
    const formattedName = name.toLowerCase().endsWith('bhai') ? name : `${name}bhai`;
    return {
        fullName: `${surname} ${formattedName}`,
        community: 'Muslim'
    };
};

// Main Name Generator
export const generateRandomName = (isRoom260: boolean = false) => {
  // Case 1: Room 260 (Broker/High Value) -> Mostly Muslim Traders
  if (isRoom260) {
      return generateMuslimName();
  }

  const randGroup = Math.random();

  // Case 2: Muslim Community (25% Chance)
  if (randGroup < 0.25) {
      return generateMuslimName();
  }

  // Case 3: Darbar / Jadeja Community (15% Chance)
  if (randGroup >= 0.25 && randGroup < 0.40) {
      // Pick a Darbar Surname (Weighted heavily towards Jadeja in list)
      const surname = DARBAR_SURNAMES[getRandomInt(0, DARBAR_SURNAMES.length - 1)];
      
      const isFemale = Math.random() > 0.6; // 40% Women, 60% Men in business context usually
      
      if (isFemale) {
          // Women: Jadeja [FemaleName]ba [MuslimElderName]bhai
          
          // 1. Darbar Woman Name (e.g. Monghiba)
          const baseName = DARBAR_WOMEN_NAMES[getRandomInt(0, DARBAR_WOMEN_NAMES.length - 1)];
          const firstName = baseName.toLowerCase().endsWith('ba') ? baseName : `${baseName}ba`;

          // 2. Muslim Elder Name for suffix (e.g. Rahimbhai)
          const muslimNameBase = MUSLIM_NAMES[getRandomInt(0, MUSLIM_NAMES.length - 1)];
          const muslimSuffix = muslimNameBase.toLowerCase().endsWith('bhai') ? muslimNameBase : `${muslimNameBase}bhai`;

          return { 
              fullName: `${surname} ${firstName} ${muslimSuffix}`, 
              community: CommunityType.DARBAR 
          };
      } else {
          // Men: Add 'sinh' suffix
          const baseName = DARBAR_MEN_NAMES[getRandomInt(0, DARBAR_MEN_NAMES.length - 1)];
          // Check if already ends with sinh
          const firstName = baseName.toLowerCase().endsWith('sinh') ? baseName : `${baseName}sinh`;
          
          return { 
              fullName: `${surname} ${firstName}`, 
              community: CommunityType.DARBAR 
          };
      }
  }

  // Case 4: Extra Regional Women (15% Chance - MH, BLR, Delhi, HR)
  if (randGroup >= 0.40 && randGroup < 0.55) {
      const regionRand = Math.random();
      let surname = "";
      let firstName = "";
      
      if (regionRand < 0.25) {
          surname = MH_SURNAMES[getRandomInt(0, MH_SURNAMES.length - 1)];
          firstName = MH_WOMEN_NAMES[getRandomInt(0, MH_WOMEN_NAMES.length - 1)];
      } else if (regionRand < 0.50) {
          surname = BLR_SURNAMES[getRandomInt(0, BLR_SURNAMES.length - 1)];
          firstName = BLR_WOMEN_NAMES[getRandomInt(0, BLR_WOMEN_NAMES.length - 1)];
      } else if (regionRand < 0.75) {
          surname = DELHI_SURNAMES[getRandomInt(0, DELHI_SURNAMES.length - 1)];
          firstName = DELHI_WOMEN_NAMES[getRandomInt(0, DELHI_WOMEN_NAMES.length - 1)];
      } else {
          surname = HR_SURNAMES[getRandomInt(0, HR_SURNAMES.length - 1)];
          firstName = HR_WOMEN_NAMES[getRandomInt(0, HR_WOMEN_NAMES.length - 1)];
      }

      // Community fallback
      return { 
          fullName: `${firstName} ${surname}`, 
          community: CommunityType.LEUVA // Using Leuva as fallback community type for non-Gujaratis
      };
  }

  // Case 5: Patel Community (45% Chance - Leuva/Kadva)
  const isLeuva = Math.random() > 0.5;
  const community = isLeuva ? CommunityType.LEUVA : CommunityType.KADVA;
  
  // 1. Pick Surname based on Community
  const surnameList = isLeuva ? LEUVA_SURNAMES : KADVA_SURNAMES;
  const surname = surnameList[getRandomInt(0, surnameList.length - 1)];
  
  // 2. Determine Gender & Name Type
  const isFemalePatel = Math.random() > 0.5; // 50% Men, 50% Women
  let firstName = "";
  let pNameRand = Math.random();

  if (isFemalePatel) {
      if (pNameRand < 0.30) {
         // 30% Chance: Swaminarayan / Religious Name
         const baseName = SWAMINARAYAN_WOMEN_NAMES[getRandomInt(0, SWAMINARAYAN_WOMEN_NAMES.length - 1)];
         firstName = Math.random() > 0.5 ? `${baseName}ben` : baseName;
      } else if (pNameRand < 0.65) {
         // 35% Chance: Traditional Woman -> Must end in 'ben'
         const baseName = TRADITIONAL_WOMEN_NAMES[getRandomInt(0, TRADITIONAL_WOMEN_NAMES.length - 1)];
         firstName = baseName.toLowerCase().endsWith('ben') ? baseName : `${baseName}ben`;
      } else {
         // 35% Chance: Modern Girl -> No 'ben', modern names
         firstName = MODERN_GIRL_NAMES[getRandomInt(0, MODERN_GIRL_NAMES.length - 1)];
      }
  } else {
      // Patel Men
      if (pNameRand < 0.50) {
          // Traditional Men -> Chance of ending in 'bhai'
          const baseName = PATEL_MEN_NAMES[getRandomInt(0, PATEL_MEN_NAMES.length - 1)];
          firstName = Math.random() > 0.5 ? (baseName.toLowerCase().endsWith('bhai') ? baseName : `${baseName}bhai`) : baseName;
      } else {
          // Modern Boys
          firstName = MODERN_BOY_NAMES[getRandomInt(0, MODERN_BOY_NAMES.length - 1)];
      }
  }

  const fullName = `${surname} ${firstName}`;
  return { fullName, community };
};

export const generateBillId = () => {
  const random7 = Math.floor(1000000 + Math.random() * 9000000);
  return `SDMPO${random7}`;
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const generateAutoBill = (minAmount: number, maxAmount: number): Bill => {
  const isHighValue = minAmount >= 10000000; // 1 Crore+ Check
  
  // 1. Calculate Base Price first to determine total
  const adjustedMin = Math.max(0, (minAmount - 28000 - 19000) / 1.18);
  const adjustedMax = Math.max(0, (maxAmount - 28000 - 19000) / 1.18);
  const basePrice = getRandomInt(adjustedMin, adjustedMax);
  
  const product: Product = {
    name: PRODUCT_NAMES[getRandomInt(0, PRODUCT_NAMES.length - 1)],
    price: basePrice,
    gstRate: 0.18
  };

  const gstAmount = basePrice * product.gstRate;
  
  let total = basePrice + gstAmount + SANDHIYA_TAX_AMOUNT + PATHAN_TAX_AMOUNT;
  
  // 2. Determine Room & Type based on strict rules
  let assignedRoom = "101"; 
  let isSingleParty = false;
  let dalaliFee = 0;

  if (isHighValue) {
      // 1Cr - 4Cr -> Room 260 Specific Rule
      assignedRoom = "260";
      isSingleParty = false;
      dalaliFee = DALALI_FEE;
      total += dalaliFee; // Add Dalali to total
  } else if (total >= 10000000) {
       // Old logic fallback for 450 (if needed, but our timer logic separates this now)
      assignedRoom = "450";
      isSingleParty = Math.random() < 0.2; 
  } else {
      // Standard Range (10k - 99L)
      if (Math.random() < 0.3) {
          // Self/Cash -> Room 340
          isSingleParty = true;
          assignedRoom = "340"; 
      } else {
          // Standard Dual -> Room 110 to 200
          isSingleParty = false;
          assignedRoom = getRandomInt(110, 200).toString(); 
      }
  }
  
  // Determine Names based on Room
  const isRoom260 = assignedRoom === "260";
  let sender = generateRandomName(isRoom260);
  let receiver: { fullName: string; community: any };
  let receiverAddress: string;

  if (isSingleParty) {
    receiver = { fullName: "Self (Cash)", community: sender.community };
    receiverAddress = "Counter Sale (Cash)";
  } else {
    receiver = generateRandomName(isRoom260);
    // Ensure different names
    while (sender.fullName === receiver.fullName) {
      receiver = generateRandomName(isRoom260);
    }
    receiverAddress = generateSuratAddress();
  }
  
  const senderAddress = generateSuratAddress();

  return {
    id: generateBillId(),
    senderName: sender.fullName,
    senderAddress: senderAddress,
    receiverName: receiver.fullName,
    receiverAddress: receiverAddress,
    date: new Date().toISOString(),
    items: [product],
    extraProducts: [],
    subtotal: basePrice,
    gstAmount: gstAmount,
    sandhiyaTax: SANDHIYA_TAX_AMOUNT,
    pathanTax: PATHAN_TAX_AMOUNT,
    totalAmount: total,
    isManual: false,
    timestamp: Date.now(),
    status: 'Verifying',
    assignedRoom: assignedRoom 
  };
};

// --- Helper Functions ---

const getBenName = (fullName: string) => {
  if (fullName.includes('Self')) return 'Sir/Ma\'am';
  
  const parts = fullName.split(' ');
  // Handle Darbar names (Jadeja Jayrajsinh etc) OR Jadeja Monghiba Rahimbhai
  // Usually format is Surname Firstname MiddleName
  // If Darbar, check for 'ba' or 'sinh' in the firstname (parts[1])
  
  const firstName = parts.length > 1 ? parts[1] : parts[0];
  
  if (firstName.toLowerCase().endsWith('ba')) return firstName; // e.g. Hetalba
  if (firstName.toLowerCase().endsWith('sinh')) return firstName; // e.g. Jayrajsinh
  
  // Muslim
  if (firstName.toLowerCase().endsWith('bhai')) return firstName;

  // Patel / General Women
  if (firstName.toLowerCase().endsWith('ben')) return firstName;
  
  // If no suffix is found, check if it's a known male name (we can just return firstName to avoid Aaravben)
  // For chat generator simplicity, we don't need to force a suffix if one isn't there natively.
  return firstName; 
};

// --- MAIN GENERATOR ---

export const generateSmartChatSequence = (
  bill: Bill, 
  salesEmpId: string, 
  salesEmpName: string, 
  salesRoom: string,
  financeEmpName: string = "Finance Manager",
  docVerifierEmpName: string = "Doc Verifier",
  docVerifierEmpId: string = "doc-verifier"
): ChatMessage[] => {
  const messages: ChatMessage[] = [];
  let currentTime = 0;
  
  // Standard slow pace for reading, faster for cash counter
  const isCashCounter = salesRoom === '340';
  
  const addMsg = (msg: Omit<ChatMessage, 'timestamp' | 'id'>, customDelay?: number) => {
    // Faster gap for cash counter to clear queue quickly
    let baseGap = isCashCounter ? getRandomInt(2500, 4000) : getRandomInt(6000, 10000);
    const gap = customDelay || baseGap; 
    currentTime += gap;
    messages.push({
      ...msg,
      id: `chat-${bill.id}-${messages.length}`,
      timestamp: currentTime
    });
  };

  const isRoom260 = salesRoom === '260';
  const isSelf = bill.receiverName === "Self (Cash)";
  const senderName = bill.senderName;
  const receiverName = bill.receiverName;
  const senderBen = getBenName(senderName);
  
  const bankCharge = isSelf ? 0 : 389; 
  const dalaliFee = isRoom260 ? DALALI_FEE : 0;
  
  // Ensure totals match the bill object
  const finalTotal = bill.totalAmount + bankCharge; // bill.totalAmount already includes dalali for Room 260

  const breakdownData = {
      total: bill.subtotal,
      sandhiyaTax: bill.sandhiyaTax,
      pathanTax: bill.pathanTax,
      bankCharge: bankCharge,
      finalTotal: finalTotal
  };

  // --- COMMON FLOW START (Sales Room) ---
  
  addMsg({
      senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
      text: `GENERATING INVOICE #${bill.id}...`,
      messageType: 'csl_intro', metadata: { billId: bill.id }
  }, 1000);

  if (salesRoom === '450') {
      addMsg({
           senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
           text: `Welcome ${senderName} (VIP). Priority handling active.`
      });
  } else if (isCashCounter) {
      addMsg({
           senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
           text: `Counter Sales: ${senderName}.`
      });
  } else if (isRoom260) {
     // Room 260 Intro
      addMsg({
           senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
           text: `Salaam ${senderName}. High-value transaction initiate karu chu.`
      });
  } else {
      addMsg({
           senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
           text: `${senderBen}, receipt ne details verify karavo.`
      });
  }

  // Dealer Action - UPDATED TO INCLUDE BILL
  addMsg({
      senderId: 'dealer', senderName: `${senderName}`, isEmployee: false, channel: salesRoom,
      text: `Details sent.`,
      messageType: 'receipt_anim',
      metadata: { bill: bill } // Pass the full bill object
  });

  // > 10 Lakhs validation documents logic (Verification slips)
  if (bill.totalAmount > 1000000) {
      // Receiver sends documents
      addMsg({
          senderId: 'receiver', senderName: receiverName, isEmployee: false, channel: salesRoom,
          text: `વેરા બિલ, મહાનગરપાલિકા દાખલો અને આવકનો દાખલો મોકલું છું. પ્લીઝ ચેક કરો.`,
          messageType: 'verification_slips',
          metadata: { bill: bill, senderName: senderName, receiverName: receiverName }
      }, 3000);
      
      // Wait for Room 115 verification
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Pending document verification from Room 115...`,
          messageType: 'round_loader'
      }, 2000);

      // Room 115 doc verifier jumps in to confirm
      addMsg({
          senderId: docVerifierEmpId, senderName: docVerifierEmpName, isEmployee: true, channel: salesRoom,
          text: `${receiverName} ના તમામ ડોક્યુમેન્ટ્સ વેરીફાઈડ. (All documents verified)`,
      }, 5000); // give some delay for "checking"
  }

  // --- ROOM 260 SPECIFIC: DALAL VERIFICATION ---
  if (isRoom260) {
      // 1. Customer provides verification name
      // Generate random Dalal Verification Name (Muslim + Bhai)
      const dalalVerificationName = generateMuslimName().fullName;

      addMsg({
          senderId: 'dealer', senderName: `${senderName}`, isEmployee: false, channel: salesRoom,
          text: `Verify name: ${dalalVerificationName}`,
          messageType: 'dalal_verify_req'
      });

      // 2. Employee sends to 210 for verification (Internal)
      const addFinanceMsg = (msg: Omit<ChatMessage, 'timestamp' | 'id'>, customDelay?: number) => {
        const gap = customDelay || getRandomInt(4000, 7000);
        currentTime += gap;
        messages.push({
            ...msg,
            id: `chat-fin-dalal-${bill.id}-${messages.length}`,
            timestamp: currentTime,
            channel: '210' 
        });
      };

      addFinanceMsg({
          senderId: 'system', senderName: 'System', isEmployee: false, channel: '210',
          text: `Dalal Verification Req from Room 260: ${dalalVerificationName}`
      }, 100);

      addFinanceMsg({
          senderId: 'finance_emp', senderName: financeEmpName, isEmployee: true, channel: '210',
          text: `Verifying identity...`
      });

      addFinanceMsg({
          senderId: 'finance_emp', senderName: financeEmpName, isEmployee: true, channel: '210',
          text: `Dalal Verified: ${dalalVerificationName}`,
          messageType: 'dalal_verified'
      });

      // 3. Back to Room 260 - Employee Confirms
      // Sync timestamp logic roughly
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Ha ready che.`, // "Yes it is ready"
      }, 500);

      // 4. Employee sends Dalali Fee Animation
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Abdul Pathan Dalali Fee`,
          messageType: 'dalal_fee_card',
          metadata: { amount: DALALI_FEE }
      });
  }

  // Breakdown in Sales Room
  addMsg({
      senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
      text: `Calculated Final Amount:`,
      messageType: 'bill_breakdown',
      metadata: { breakdown: breakdownData }
  }, isCashCounter ? 2000 : 4000);

  // --- BRANCHING LOGIC: CASH COUNTER (340) vs STANDARD ---
  
  if (isCashCounter) {
      // --- CASH COUNTER LOGIC (NO ROOM 210) ---
      
      // 1. Employee asks for cash
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Total Amount: ${formatCurrency(finalTotal)}. Please hand over cash.`
      });

      // 2. Customer gives cash (Simulated)
      addMsg({
          senderId: 'dealer', senderName: senderName, isEmployee: false, channel: salesRoom,
          text: `Payment: Cash provided.`
      });

      // 3. Employee counts/verifies
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Counting cash...`,
          messageType: 'otp_verify_anim' // Reusing verification animation for cash counting visuals
      }, 2000);

      // 4. Verification Success (Triggers AppContext update via finance_approval type)
      // Note: We send this from Sales Emp in 340, but type 'finance_approval' ensures Bill gets verified in context
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Cash Verified. Payment received: ${formatCurrency(finalTotal)}.`,
          messageType: 'finance_approval', 
          metadata: { billId: bill.id }
      }, 2000);

      // 5. Closing
      addMsg({
           senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
           text: `Transaction Complete.`
      }, 2000);

  } else {
      // --- STANDARD LOGIC (FORWARD TO ROOM 210) ---

      // OTP Step
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `OTP Request`,
          messageType: 'otp_req'
      });

      const otp = getRandomInt(100000, 999999);
      addMsg({
          senderId: isSelf ? 'dealer' : 'customer', 
          senderName: isSelf ? senderName : receiverName, 
          isEmployee: false, channel: salesRoom,
          text: `OTP: ${otp}`,
          messageType: 'otp_verify_anim'
      });

      // Bank Step
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `OTP Matched. Forwarding to Finance (Room 210) for internal verification.`
      });

      // --- ROOM 210 (FINANCE) INTERACTION ---
      // These messages appear ONLY in Room 210 channel
      
      const addFinanceMsg = (msg: Omit<ChatMessage, 'timestamp' | 'id'>, customDelay?: number) => {
          const gap = customDelay || getRandomInt(4000, 7000);
          currentTime += gap;
          messages.push({
              ...msg,
              id: `chat-fin-${bill.id}-${messages.length}`,
              timestamp: currentTime,
              channel: '210' // Explicitly set to Finance Room
          });
      };

      // Switch context to Finance (Internal)
      addFinanceMsg({
          senderId: 'system', senderName: 'System', isEmployee: false, channel: '210',
          text: `New Verification Request from Room ${salesRoom} (Invoice #${bill.id})`,
          messageType: 'text'
      }, 100);

      addFinanceMsg({
          senderId: 'finance_emp', senderName: financeEmpName, isEmployee: true, channel: '210',
          text: `Checking payment details for ${formatCurrency(finalTotal)}...`
      });

      addFinanceMsg({
          senderId: 'finance_emp', senderName: financeEmpName, isEmployee: true, channel: '210',
          text: `Payment verified in bank account.`,
          messageType: 'bank_verification_success'
      });

      addFinanceMsg({
          senderId: 'finance_emp', senderName: financeEmpName, isEmployee: true, channel: '210',
          text: `Approved`,
          messageType: 'approving_anim' 
      });

      // --- BACK TO SALES ROOM ---
      
      // Update: Sales Emp confirms receipt, System doesn't talk to customer directly about "Waiting"
      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Finance has confirmed the payment.`,
      }, 2000);

      addMsg({
          senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
          text: `Transaction Verified.`,
          messageType: 'finance_approval',
          metadata: { billId: bill.id }
      }, 1000);
      
      addMsg({
           senderId: salesEmpId, senderName: salesEmpName, isEmployee: true, channel: salesRoom,
           text: `Thank you for your business.`
      });
  }

  return messages;
};
