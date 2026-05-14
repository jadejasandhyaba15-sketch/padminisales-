
import React, { useEffect, useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { IndianRupee, Landmark, ShieldCheck, TrendingUp, Users, Briefcase, ChevronRight, X, User } from 'lucide-react';
import { formatCurrency } from '../utils/generators';

// Custom CountUp Component
const CountUp: React.FC<{ end: number; duration?: number; prefix?: string; className?: string }> = ({ end, duration = 2000, prefix = '', className='' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startValue = count; 

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(startValue + (end - startValue) * ease);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return (
    <span className={className}>
      {prefix}{new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.floor(count))}
    </span>
  );
};

const Payments: React.FC = () => {
  const { totalRevenue, totalSandhiyaTax, totalPathanTax, employees } = useApp();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  // --- 1. Calculate Totals by Role ---
  const roleStats = useMemo(() => {
    const stats: Record<string, number> = {
      "C.E.O.": 0,
      "Fund Manager": 0,
      "Bank Manager": 0,
      "Sandhiya Manager": 0,
      "Pathan Manager": 0,
      "Employee": 0,
      "H.R.": 0 // Added HR as per system constants
    };

    employees.forEach(emp => {
      // Aggregate commission based on role
      if (stats.hasOwnProperty(emp.role)) {
        stats[emp.role] += (emp.totalCommission || 0);
      } else {
        // Fallback for any other roles to Employee bucket if needed, or ignore
        stats["Employee"] += (emp.totalCommission || 0);
      }
    });

    return stats;
  }, [employees]);

  // Define the display cards configuration
  const displayCategories = [
    { id: "C.E.O.", label: "C.E.O.", icon: Briefcase, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
    { id: "Fund Manager", label: "Fund Manager", icon: TrendingUp, color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" },
    { id: "Bank Manager", label: "Bank Manager", icon: Landmark, color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400" },
    { id: "Sandhiya Manager", label: "Sandhiya Manager", icon: Users, color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
    { id: "Pathan Manager", label: "Pathan Manager", icon: ShieldCheck, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" },
    { id: "H.R.", label: "H.R. Dept", icon: Users, color: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400" }, // Added HR Card
    { id: "Employee", label: "Employees", icon: User, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" },
  ];

  // Filter employees for the selected modal
  const selectedEmployees = useMemo(() => {
    if (!selectedRole) return [];
    return employees.filter(e => e.role === selectedRole);
  }, [selectedRole, employees]);

  return (
    <div className="space-y-6 md:space-y-8 h-full p-2 max-w-[1600px] mx-auto pb-24">
       
       {/* --- HEADER --- */}
       <div className="flex items-center space-x-3 md:space-x-4 mb-4 md:mb-8">
         <div className="p-3 md:p-4 bg-[#E9E9E9] dark:bg-[#333333] rounded-full text-[#111] dark:text-white transition-colors">
            <TrendingUp className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />
         </div>
         <div>
            <h2 className="text-2xl md:text-4xl font-semibold text-[#111] dark:text-white transition-colors">Payments & Taxes</h2>
            <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 font-medium mt-1">Real-time revenue monitoring</p>
         </div>
       </div>

       {/* --- MAIN REVENUE CARDS (Existing) --- */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Card 1: Revenue */}
          <div className="bg-white dark:bg-[#191919] rounded-[24px] md:rounded-[32px] shadow-sm p-5 md:p-8 flex flex-col justify-between min-h-[180px] md:h-64 relative overflow-hidden group border border-transparent dark:border-[#333333] hover:shadow-lg transition-all animate-pop">
              <div className="absolute -right-6 -top-6 w-20 h-20 md:w-32 md:h-32 bg-emerald-100 dark:bg-emerald-900/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10 flex justify-between items-start">
                  <div className="p-3 md:p-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-600 dark:text-emerald-400">
                      <IndianRupee className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />
                  </div>
                  <div className="text-right">
                      <p className="text-[10px] md:text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 md:px-3 md:py-1 rounded-full">Revenue</p>
                  </div>
              </div>
              <div className="relative z-10 mt-3 md:mt-4">
                  <p className="text-xs md:text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Total payment</p>
                  <CountUp end={totalRevenue} prefix="₹" className="text-3xl md:text-5xl font-semibold text-[#111] dark:text-white tracking-tight" />
              </div>
          </div>

          {/* Card 2: Sandhiya Tax */}
          <div className="bg-white dark:bg-[#191919] rounded-[24px] md:rounded-[32px] shadow-sm p-5 md:p-8 flex flex-col justify-between min-h-[180px] md:h-64 relative overflow-hidden group border border-transparent dark:border-[#333333] hover:shadow-lg transition-all animate-pop" style={{ animationDelay: '0.1s' }}>
              <div className="absolute -right-6 -top-6 w-20 h-20 md:w-32 md:h-32 bg-red-100 dark:bg-red-900/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10 flex justify-between items-start">
                  <div className="p-3 md:p-4 bg-red-100 dark:bg-red-900/30 rounded-full text-[#E60023] dark:text-red-400">
                      <Landmark className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />
                  </div>
                  <div className="text-right">
                      <p className="text-[10px] md:text-xs font-bold text-[#E60023] dark:text-red-400 uppercase tracking-wider bg-red-50 dark:bg-red-900/20 px-2 py-1 md:px-3 md:py-1 rounded-full">Community</p>
                  </div>
              </div>
              <div className="relative z-10 mt-3 md:mt-4">
                  <p className="text-xs md:text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Sandhiya tax</p>
                  <CountUp end={totalSandhiyaTax} prefix="₹" className="text-3xl md:text-5xl font-semibold text-[#111] dark:text-white tracking-tight" />
              </div>
          </div>

          {/* Card 3: Pathan Tax */}
          <div className="bg-white dark:bg-[#191919] rounded-[24px] md:rounded-[32px] shadow-sm p-5 md:p-8 flex flex-col justify-between min-h-[180px] md:h-64 relative overflow-hidden group border border-transparent dark:border-[#333333] hover:shadow-lg transition-all animate-pop" style={{ animationDelay: '0.2s' }}>
              <div className="absolute -right-6 -top-6 w-20 h-20 md:w-32 md:h-32 bg-purple-100 dark:bg-purple-900/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10 flex justify-between items-start">
                  <div className="p-3 md:p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400">
                      <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />
                  </div>
                  <div className="text-right">
                      <p className="text-[10px] md:text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider bg-purple-50 dark:bg-purple-900/20 px-2 py-1 md:px-3 md:py-1 rounded-full">Security</p>
                  </div>
              </div>
              <div className="relative z-10 mt-3 md:mt-4">
                  <p className="text-xs md:text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Pathan tax</p>
                  <CountUp end={totalPathanTax} prefix="₹" className="text-3xl md:text-5xl font-semibold text-[#111] dark:text-white tracking-tight" />
              </div>
          </div>
       </div>

       {/* --- NEW SECTION: EMPLOYEE COMMISSION BREAKDOWN --- */}
       <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-2xl font-bold text-[#111] dark:text-white">Staff Commissions</h3>
             <span className="text-xs font-medium text-gray-500 bg-gray-100 dark:bg-[#333] px-3 py-1 rounded-full">Live Updates</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayCategories.map((cat) => {
                  const total = roleStats[cat.id] || 0;
                  return (
                      <button 
                        key={cat.id}
                        onClick={() => setSelectedRole(cat.id)}
                        className="bg-white dark:bg-[#191919] p-5 rounded-[24px] border border-transparent dark:border-[#333] shadow-sm hover:shadow-md transition-all flex items-center justify-between group text-left"
                      >
                         <div className="flex items-center gap-4">
                             <div className={`w-12 h-12 rounded-full flex items-center justify-center ${cat.color}`}>
                                 <cat.icon className="w-6 h-6" strokeWidth={2.5} />
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{cat.label}</p>
                                 <CountUp end={total} prefix="₹" className="text-2xl font-bold text-[#111] dark:text-white" />
                             </div>
                         </div>
                         <div className="bg-gray-100 dark:bg-[#333] p-2 rounded-full text-gray-400 group-hover:bg-[#E60023] group-hover:text-white transition-colors">
                             <ChevronRight className="w-5 h-5" />
                         </div>
                      </button>
                  );
              })}
          </div>
       </div>

       {/* --- DETAIL MODAL OVERLAY --- */}
       {selectedRole && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-[#191919] w-full max-w-4xl max-h-[85vh] rounded-[32px] shadow-2xl overflow-hidden flex flex-col animate-pop border border-transparent dark:border-[#333]">
                
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-100 dark:border-[#333] flex justify-between items-center bg-white dark:bg-[#191919] z-10">
                    <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-full ${displayCategories.find(c => c.id === selectedRole)?.color}`}>
                            {React.createElement(displayCategories.find(c => c.id === selectedRole)?.icon || User, { className: "w-6 h-6" })}
                        </div>
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold text-[#111] dark:text-white">{selectedRole === 'Employee' ? 'Employees' : selectedRole}</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Commission Pool</p>
                        </div>
                    </div>
                    <div className="text-right mr-4 hidden md:block">
                        <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Total Earned</p>
                        <CountUp end={roleStats[selectedRole]} prefix="₹" className="text-2xl font-bold text-[#E60023]" />
                    </div>
                    <button 
                        onClick={() => setSelectedRole(null)}
                        className="p-2 bg-gray-100 dark:bg-[#333] rounded-full hover:bg-gray-200 dark:hover:bg-[#444] transition-colors"
                    >
                        <X className="w-6 h-6 text-[#111] dark:text-white" />
                    </button>
                </div>

                {/* Mobile Total Header (Visible only on small screens) */}
                <div className="md:hidden px-6 py-4 bg-[#F9F9F9] dark:bg-[#222] border-b border-gray-100 dark:border-[#333] flex justify-between items-center">
                     <span className="text-sm font-semibold text-gray-500">Total Group Earnings</span>
                     <CountUp end={roleStats[selectedRole]} prefix="₹" className="text-xl font-bold text-[#E60023]" />
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar">
                    {selectedEmployees.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {selectedEmployees.map((emp) => (
                                <div key={emp.id} className="flex items-center justify-between p-4 bg-[#F9F9F9] dark:bg-[#222] rounded-[24px] border border-transparent hover:border-gray-200 dark:hover:border-[#444] transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <img 
                                                src={emp.imageUrl} 
                                                alt={emp.name} 
                                                className="w-14 h-14 rounded-full object-cover border-2 border-white dark:border-[#333] shadow-sm" 
                                            />
                                            {/* Status Dot in Modal */}
                                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-[#222] ${emp.isOnline !== false ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#111] dark:text-white text-base">{emp.name}</h4>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs font-semibold bg-white dark:bg-[#333] px-2 py-0.5 rounded-full text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-[#444]">
                                                    Room {emp.roomNumber || 'N/A'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Commission</p>
                                        <CountUp 
                                            end={emp.totalCommission || 0} 
                                            prefix="₹" 
                                            className="text-lg md:text-xl font-bold text-[#111] dark:text-white group-hover:text-[#E60023] transition-colors" 
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
                            <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
                            <p className="text-lg font-semibold text-gray-400">No employees found in this role</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-100 dark:border-[#333] bg-white dark:bg-[#191919] text-center text-xs text-gray-400 font-medium">
                    Auto-updating live metrics based on transaction volume
                </div>
            </div>
         </div>
       )}

    </div>
  );
};

export default Payments;
