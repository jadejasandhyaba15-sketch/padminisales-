
import React, { useState, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Cropper from 'react-easy-crop';
import { getCroppedImg } from '../utils/cropImage';
import { useApp } from '../context/AppContext';
import { Employee } from '../types';
import { formatCurrency } from '../utils/generators';
import { UserPlus, Upload, X, Edit2, Users, Key, Camera, ChevronDown, Check, Briefcase, KeyRound, Lock, TrendingUp, DollarSign, Power, FileDown, Eye, Settings } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// --- Official Blue Verified Badge (Solid Circle Style) ---
const VerifiedBadge = () => (
  <svg 
    viewBox="0 0 24 24" 
    className="w-4 h-4 md:w-5 md:h-5 ml-1.5 flex-shrink-0 text-[#0095F6] inline-block align-middle" 
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="12" fill="currentColor" />
    <path d="M7.5 12.5L10.5 15.5L16.5 8.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Employees: React.FC = () => {
  const { employees, bills, archivedBills = [], addEmployee, updateEmployee, departmentMap, updateDepartmentMap } = useApp();
  
  // UI State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentEmployeeId, setCurrentEmployeeId] = useState<string | null>(null);

  // Settings Modal State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [tempDepartmentMap, setTempDepartmentMap] = useState<Record<string, string>>({});

  const [currentStats, setCurrentStats] = useState<{ bills: number, commission: number } | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [isOnline, setIsOnline] = useState(true); // Default to active
  const [commissionAmount, setCommissionAmount] = useState<number | ''>(''); // New field for commission Amount
  
  // Dropdown States
  const [isRoomDropdownOpen, setIsRoomDropdownOpen] = useState(false); 
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  
  // Image & Cropper State
  const [imageSrc, setImageSrc] = useState<string | null>(null); // Original file src
  const [previewUrl, setPreviewUrl] = useState<string | null>(null); // Final cropped result
  const [isCropping, setIsCropping] = useState(false);
  
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // PDF Preview Modal State
  const [previewEmployee, setPreviewEmployee] = useState<Employee | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Constants - Room Range 110 to 1340
  const roomOptions = useMemo(() => {
    const start = 110;
    const end = 1340;
    return Array.from({ length: end - start + 1 }, (_, i) => (start + i).toString());
  }, []);

  // Job Role Options
  const jobRoleOptions = useMemo(() => [
    "H.R.",
    "C.E.O.",
    "Employee",
    "Fund Manager",
    "Bank Manager",
    "Sandhiya Manager",
    "Pathan Manager",
    "Doc Verifier"
  ], []);

  // Handlers
  const openAddModal = () => {
      setIsEditing(false);
      setCurrentEmployeeId(null);
      setName('');
      setRole('');
      setRoomNumber('');
      setIsOnline(true);
      setCommissionAmount(''); // Reset commission amount
      setCurrentStats(null);
      setIsRoomDropdownOpen(false);
      setIsRoleDropdownOpen(false);
      setPreviewUrl(null);
      setImageSrc(null);
      setIsCropping(false);

      setIsFormOpen(true);
      resetCropper();
  };

  const openEditModal = (emp: Employee) => {
      setIsEditing(true);
      setCurrentEmployeeId(emp.id);
      setName(emp.name);
      setRole(emp.role);
      setRoomNumber(emp.roomNumber || '');
      setIsOnline(emp.isOnline !== false); // Default true if undefined
      setCommissionAmount(emp.commissionAmount || ''); // Set loaded commission amount
      // Set Stats for Display
      setCurrentStats({
          bills: emp.billsProcessed || 0,
          commission: emp.totalCommission || 0
      });

      setIsRoomDropdownOpen(false);
      setIsRoleDropdownOpen(false);
      setPreviewUrl(emp.imageUrl);
      setImageSrc(null); 
      setIsCropping(false);
      setIsFormOpen(true);
      resetCropper();
  };

  const resetCropper = () => {
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setRotation(0);
  };

  const closeFormModal = () => {
      setIsFormOpen(false);
      setIsCropping(false);
  };

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const imageDataUrl = await readFile(file);
      setImageSrc(imageDataUrl as string);
      setIsCropping(true);
    }
  };

  const readFile = (file: File) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.addEventListener('load', () => resolve(reader.result), false);
      reader.readAsDataURL(file);
    });
  };

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const saveCroppedImage = async () => {
      if (imageSrc && croppedAreaPixels) {
          try {
              const croppedImage = await getCroppedImg(
                  imageSrc,
                  croppedAreaPixels,
                  rotation
              );
              setPreviewUrl(croppedImage);
              setIsCropping(false);
          } catch (e) {
              console.error(e);
          }
      }
  };

  const handleSave = (e: React.FormEvent) => {
      e.preventDefault();
      
      const newEmployee: Employee = {
          id: isEditing && currentEmployeeId ? currentEmployeeId : Date.now().toString(),
          name,
          role,
          roomNumber,
          imageUrl: previewUrl || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop',
          isOnline: isOnline,
          commissionAmount: commissionAmount === '' ? undefined : Number(commissionAmount),
          // Preserve existing stats if editing
          billsProcessed: isEditing && currentStats ? currentStats.bills : 0,
          totalCommission: isEditing && currentStats ? currentStats.commission : 0
      };

      if (isEditing) {
          updateEmployee(newEmployee);
      } else {
          addEmployee(newEmployee);
      }
      closeFormModal();
  };

  // Helper to check if a room is taken by ANOTHER employee
  const isRoomTaken = (rNum: string) => {
      // NOTE: Removed logic to allow multiple employees per room according to user request
      return false;
  };

  const generatePDFDoc = async (emp: Employee): Promise<jsPDF> => {
      // Merge active + archived bills and verify assignments
      const employeeBills = [...bills, ...archivedBills].filter(
          b => b.assignedRoom === emp.roomNumber && b.status === 'Verified'
      );
      
      // Sort by timeline ascending
      employeeBills.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

      const doc = new jsPDF();
      
      const formatAmount = (amt: number) => {
         const numStr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amt);
         const cleanNumStr = numStr.replace(/[^\d,\-]/g, '');
         return `Rs. ${cleanNumStr}`;
      };

      const processAvatar = async (dataUrl: string): Promise<string> => {
          return new Promise((resolve, reject) => {
              const img = new Image();
              img.crossOrigin = 'Anonymous';
              img.onload = () => {
                  const canvas = document.createElement('canvas');
                  canvas.width = 120;
                  canvas.height = 120;
                  const ctx = canvas.getContext('2d');
                  if (!ctx) return resolve(dataUrl);
                  
                  ctx.beginPath();
                  ctx.arc(60, 60, 60, 0, Math.PI * 2);
                  ctx.closePath();
                  ctx.clip();
                  
                  ctx.drawImage(img, 0, 0, 120, 120);
                  resolve(canvas.toDataURL('image/png'));
              };
              img.onerror = () => resolve(dataUrl);
              img.src = dataUrl;
          });
      };

      let avatarDataUrl = '';
      if (emp.imageUrl && emp.imageUrl.startsWith('data:image')) {
          avatarDataUrl = await processAvatar(emp.imageUrl);
      }

      const drawHeader = (data: any) => {
          doc.setFontSize(22);
          doc.setTextColor(230, 0, 35);
          doc.text('STATEMENT OF EARNINGS', 14, 22);
          
          doc.setFontSize(12);
          doc.setTextColor(0, 0, 0);
          
          // Draw Employee details
          let startY = 32;
          doc.text(`Employee: ${emp.name}`, 14, startY);
          
          // Draw Blue Tick Badge
          const textWidth = doc.getTextWidth(`Employee: ${emp.name}`);
          const badgeCenterX = 14 + textWidth + 5;
          const badgeCenterY = startY - 1;
          const badgeRadius = 3.5;
          
          // Blue circle
          doc.setFillColor(0, 149, 246);
          doc.circle(badgeCenterX, badgeCenterY, badgeRadius, 'F');
          
          // White tick
          doc.setDrawColor(255, 255, 255);
          doc.setLineWidth(1);
          doc.line(badgeCenterX - 1.5, badgeCenterY, badgeCenterX - 0.5, badgeCenterY + 1.5);
          doc.line(badgeCenterX - 0.5, badgeCenterY + 1.5, badgeCenterX + 2, badgeCenterY - 1.5);
          
          doc.setFontSize(12);
          doc.setTextColor(0, 0, 0);
          doc.text(`Role: ${emp.role}`, 14, startY + 6);
          doc.text(`Room: ${departmentMap[emp.roomNumber || ''] || `Room ${emp.roomNumber}`}`, 14, startY + 12);
          doc.text(`Report Generated: ${new Date().toLocaleString()}`, 14, startY + 18);

          // Add Profile Image on Top Right
          if (avatarDataUrl) {
              try {
                  doc.addImage(avatarDataUrl, 'PNG', 160, 15, 30, 30);
              } catch (e) {
                  console.error('Could not render image in PDF', e);
              }
          }
      };

      const tableData = employeeBills.map((b, index) => [
        index + 1,
        new Date(b.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
        b.receiverName,
        formatAmount(b.totalAmount),
        b.status
      ]);

      autoTable(doc, {
        startY: 62,
        head: [['#', 'Date & Time', 'Receiver', 'Amount', 'Status']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [230, 0, 35] },
        didDrawPage: drawHeader, // Draw header on every page
        margin: { top: 62 } // Leave space for header
      });

      const totalAmount = employeeBills.reduce((sum, b) => sum + b.totalAmount, 0);
      
      // Recalculate commissions properly
      let totalCalculatedCommission = 0;
      if (emp.commissionAmount) {
          totalCalculatedCommission = employeeBills.length * emp.commissionAmount;
      }
      
      const finalY = (doc as any).lastAutoTable?.finalY || 62;
      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.text(`Total Sales: ${formatAmount(totalAmount)}`, 14, finalY + 14);
      doc.text(`Total Commission Earned: ${formatAmount(totalCalculatedCommission)}`, 14, finalY + 22);

      return doc;
  };


  const handlePreviewPDF = (e: React.MouseEvent, emp: Employee) => {
      e.stopPropagation();
      setPreviewEmployee(emp);
  };

  const handleDownloadPDF = async (e: React.MouseEvent, emp: Employee) => {
      e.stopPropagation();
      const doc = await generatePDFDoc(emp);
      doc.save(`Padmini_Record_${emp.name.replace(/\s+/g, '_')}.pdf`);
  };

  const handleDownloadFromPreview = async () => {
      if (previewEmployee) {
          const doc = await generatePDFDoc(previewEmployee);
          doc.save(`Padmini_Record_${previewEmployee.name.replace(/\s+/g, '_')}.pdf`);
      }
  };

  const closePreviewModal = () => {
      setPreviewEmployee(null);
  };

  return (
    <div className="h-full max-w-[1600px] mx-auto p-1 relative">
        <div className="flex justify-between items-center mb-6 px-2">
            <div>
                <h2 className="text-3xl font-semibold text-[#111] dark:text-white transition-colors tracking-tight">Team</h2>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Manage staff members</p>
            </div>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => {
                        setTempDepartmentMap({...departmentMap});
                        setIsSettingsOpen(true);
                    }}
                    className="p-3 bg-[#E9E9E9] dark:bg-[#333] hover:bg-[#d1d1d1] dark:hover:bg-[#444] rounded-full text-[#111] dark:text-white transition-colors"
                    title="Room Settings"
                >
                    <Settings className="w-5 h-5" />
                </button>
                <button 
                    onClick={openAddModal}
                    className="bg-[#E60023] hover:bg-[#ad081b] text-white px-6 py-3 rounded-full font-semibold shadow-sm flex items-center transition-all active:scale-95"
                >
                    <UserPlus className="w-5 h-5 mr-2" strokeWidth={2.5} />
                    Add Member
                </button>
            </div>
        </div>

        {/* --- EMPLOYEE GRID --- */}
        {employees.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-24 px-2">
                {employees.map((emp) => (
                    <div key={emp.id} className="bg-white dark:bg-[#191919] p-6 rounded-[32px] shadow-sm border border-transparent dark:border-[#333] group relative animate-in fade-in zoom-in duration-300 hover:shadow-lg transition-all cursor-pointer">
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={(e) => { e.stopPropagation(); openEditModal(emp); }} className="p-2 bg-[#F0F0F0] dark:bg-[#333] rounded-full hover:bg-[#E9E9E9] dark:hover:bg-[#444] text-[#111] dark:text-white transition-colors">
                                <Edit2 className="w-4 h-4" />
                            </button>
                        </div>
                        
                        <div className="flex flex-col items-center text-center mt-2" onClick={() => openEditModal(emp)}>
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full mb-4 p-0.5 border border-gray-100 dark:border-[#333]">
                                    <img src={emp.imageUrl} alt={emp.name} className="w-full h-full rounded-full object-cover shadow-sm bg-gray-100" />
                                </div>
                                {/* Online Status Dot: Green if active, Gray if inactive */}
                                <div className={`absolute bottom-4 right-1 w-4 h-4 border-2 border-white dark:border-[#191919] rounded-full ${emp.isOnline !== false ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                            </div>
                            
                            <h3 className="font-bold text-lg text-[#111] dark:text-white flex items-center justify-center gap-0.5 mb-1">
                                {emp.name}
                                <VerifiedBadge />
                            </h3>
                            
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                                {emp.role}
                            </p>
                            
                            {emp.commissionAmount !== undefined && (
                                <div className="text-xs font-semibold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full mb-3">
                                    ₹{emp.commissionAmount} Commission/Bill
                                </div>
                            )}

                            <div className="w-full space-y-2 mt-1">
                                <div className="flex items-center justify-between px-4 py-2 bg-[#F9F9F9] dark:bg-[#222] rounded-[20px]">
                                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-1.5">
                                        <KeyRound className="w-3.5 h-3.5" />
                                        Room
                                    </span>
                                    <span className="text-sm font-bold text-[#E60023]">{emp.roomNumber || 'N/A'}</span>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={(e) => handlePreviewPDF(e, emp)}
                                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#E9E9E9] hover:bg-[#d1d1d1] dark:bg-[#333] dark:hover:bg-[#444] text-[#111] dark:text-white rounded-[20px] transition-colors"
                                            title="Preview PDF"
                                        >
                                            <Eye className="w-4 h-4" />
                                            <span className="text-xs font-bold uppercase tracking-wide">Preview</span>
                                        </button>
                                        <button 
                                            onClick={(e) => handleDownloadPDF(e, emp)}
                                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-[20px] transition-colors"
                                            title="Download PDF"
                                        >
                                            <FileDown className="w-4 h-4" />
                                            <span className="text-xs font-bold uppercase tracking-wide">Download</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in">
                <div className="w-24 h-24 bg-[#F0F0F0] dark:bg-[#222] rounded-full flex items-center justify-center mb-4">
                    <Users className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-[#111] dark:text-white mb-2">No team members found</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                    Add employees to manage room assignments and verifications.
                </p>
                <button 
                    onClick={openAddModal}
                    className="mt-6 text-[#E60023] font-bold text-sm hover:underline"
                >
                    Add your first member
                </button>
            </div>
        )}

        {/* --- PDF PREVIEW MODAL --- */}
        {previewEmployee && createPortal(
            <div className="fixed inset-0 z-[120] bg-black/80 flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="bg-white dark:bg-[#191919] w-full max-w-4xl h-[90vh] rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-pop">
                    <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-[#333]">
                        <h3 className="text-lg font-bold text-[#111] dark:text-white truncate">PADMINI SALES RECORD</h3>
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={handleDownloadFromPreview}
                                className="flex items-center gap-2 bg-[#E60023] hover:bg-[#c5001e] text-white px-4 py-2 rounded-full font-semibold text-sm transition-colors pin-btn"
                            >
                                <FileDown className="w-4 h-4" />
                                Download PDF
                            </button>
                            <button onClick={closePreviewModal} className="p-2 bg-[#E9E9E9] dark:bg-[#333] hover:bg-[#d1d1d1] dark:hover:bg-[#444] rounded-full text-[#111] dark:text-white transition-colors pin-btn">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 w-full bg-white dark:bg-[#191919] overflow-y-auto p-6 md:p-8">
                        {/* HTML alternative to PDF for iframe restricted environments */}
                        <div className="max-w-3xl mx-auto">
                           <h1 className="text-3xl font-bold text-[#E60023] mb-8 uppercase tracking-wide">PADMINI SALES RECORD</h1>
                           <div className="grid grid-cols-2 gap-4 mb-8 text-sm text-gray-700 dark:text-gray-300">
                               <div><strong className="text-gray-900 dark:text-white">Employee:</strong> {previewEmployee.name}</div>
                               <div><strong className="text-gray-900 dark:text-white">Role:</strong> {previewEmployee.role}</div>
                               <div><strong className="text-gray-900 dark:text-white">Room:</strong> {previewEmployee.roomNumber || 'N/A'}</div>
                               <div><strong className="text-gray-900 dark:text-white">Report Generated:</strong> {new Date().toLocaleString()}</div>
                           </div>
                           
                           <div className="overflow-x-auto border rounded-xl border-gray-200 dark:border-[#333] mb-8">
                               <table className="w-full text-left border-collapse">
                                   <thead>
                                       <tr className="bg-[#E60023] text-white text-sm">
                                           <th className="p-3 font-semibold">#</th>
                                           <th className="p-3 font-semibold">Date & Time</th>
                                           <th className="p-3 font-semibold">Receiver</th>
                                           <th className="p-3 font-semibold text-right">Amount</th>
                                           <th className="p-3 font-semibold">Status</th>
                                       </tr>
                                   </thead>
                                   <tbody className="text-sm divide-y divide-gray-200 dark:divide-[#333]">
                                       {(() => {
                                           const allEmployeeBills = [...bills, ...archivedBills].filter(
                                               b => b.assignedRoom === previewEmployee.roomNumber && b.status === 'Verified'
                                           );
                                           
                                           let filteredBills = allEmployeeBills;
                                           filteredBills.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

                                           return (
                                               <>
                                                   {filteredBills.map((b, idx) => (
                                                       <tr key={b.id} className="hover:bg-gray-50 dark:hover:bg-[#222]">
                                                           <td className="p-3 text-gray-600 dark:text-gray-400">{idx + 1}</td>
                                                           <td className="p-3 text-gray-800 dark:text-gray-200">{new Date(b.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</td>
                                                           <td className="p-3 text-gray-800 dark:text-gray-200 font-medium">{b.receiverName}</td>
                                                           <td className="p-3 text-gray-800 dark:text-gray-200 font-mono text-right flex justify-end">{formatCurrency(b.totalAmount)}</td>
                                                           <td className="p-3">
                                                               <span className="px-2 py-1 rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-semibold">
                                                                   {b.status}
                                                               </span>
                                                           </td>
                                                       </tr>
                                                   ))}
                                                   {filteredBills.length === 0 && (
                                                       <tr>
                                                           <td colSpan={5} className="p-6 text-center text-gray-500 dark:text-gray-400">
                                                               No verified transactions found.
                                                           </td>
                                                       </tr>
                                                   )}
                                               </>
                                           );
                                       })()}
                                   </tbody>
                               </table>
                           </div>

                           {(() => {
                               const allEmployeeBills = [...bills, ...archivedBills].filter(
                                   b => b.assignedRoom === previewEmployee.roomNumber && b.status === 'Verified'
                               );
                               let filteredBills = allEmployeeBills;
                               const totalAmount = filteredBills.reduce((sum, b) => sum + b.totalAmount, 0);
                               let totalCommission = 0;
                               if (previewEmployee.commissionAmount) {
                                   totalCommission = filteredBills.length * previewEmployee.commissionAmount;
                               }
                               return (
                                   <div className="pt-6 border-t border-gray-200 dark:border-[#333] space-y-3">
                                       <div className="flex justify-between items-center text-lg">
                                           <span className="font-semibold text-gray-700 dark:text-gray-300">Total Sales:</span>
                                           <span className="font-bold text-[#111] dark:text-white text-xl font-mono flex items-center justify-end">{formatCurrency(totalAmount)}</span>
                                       </div>
                                       <div className="flex justify-between items-center text-lg">
                                           <span className="font-semibold text-gray-700 dark:text-gray-300">Total Commission Earned:</span>
                                           <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xl font-mono flex items-center justify-end">{formatCurrency(totalCommission)}</span>
                                       </div>
                                   </div>
                               );
                           })()}
                        </div>
                    </div>
                </div>
            </div>,
            document.body
        )}

        {/* --- ADD/EDIT MODAL (Using Portal) --- */}
        {isFormOpen && createPortal(
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white dark:bg-[#191919] rounded-[32px] w-full max-w-2xl shadow-2xl relative animate-pop border border-transparent dark:border-[#333] max-h-[90vh] overflow-hidden flex flex-col">
                    
                    {/* Header */}
                    <div className="p-6 md:p-8 border-b border-gray-100 dark:border-[#333] flex justify-between items-center flex-shrink-0">
                        <h3 className="text-2xl font-bold text-[#111] dark:text-white">
                            {isEditing ? 'Employee Details' : 'New employee'}
                        </h3>
                        <button onClick={closeFormModal} className="p-2 bg-[#F5F5F5] dark:bg-[#333] rounded-full hover:bg-[#E9E9E9] dark:hover:bg-[#444] text-[#111] dark:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8">
                        
                        {/* PERFORMANCE STATS SECTION (READ ONLY) - Only visible when Editing/Viewing */}
                        {isEditing && currentStats && !isCropping && (
                            <div className="mb-8 grid grid-cols-2 gap-4">
                                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 p-5 rounded-[24px] border border-emerald-100 dark:border-emerald-900/30">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 bg-white dark:bg-emerald-900/40 rounded-full text-emerald-600 dark:text-emerald-400">
                                            <TrendingUp className="w-4 h-4" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Total Bills</span>
                                    </div>
                                    <p className="text-2xl font-bold text-[#111] dark:text-white">{currentStats.bills}</p>
                                    <p className="text-[10px] text-gray-500 font-medium mt-1">Processed successfully</p>
                                </div>
                                <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-5 rounded-[24px] border border-amber-100 dark:border-amber-900/30">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 bg-white dark:bg-amber-900/40 rounded-full text-amber-600 dark:text-amber-400">
                                            <DollarSign className="w-4 h-4" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">Commission</span>
                                    </div>
                                    <p className="text-2xl font-bold text-[#111] dark:text-white">{formatCurrency(currentStats.commission)}</p>
                                    <p className="text-[10px] text-gray-500 font-medium mt-1">Total earned income</p>
                                </div>
                            </div>
                        )}

                        {isCropping ? (
                            <div className="h-[400px] relative bg-[#111] rounded-[24px] overflow-hidden flex flex-col">
                                <div className="relative flex-1">
                                    <Cropper
                                        image={imageSrc || ''}
                                        crop={crop}
                                        zoom={zoom}
                                        rotation={rotation}
                                        aspect={1}
                                        onCropChange={setCrop}
                                        onCropComplete={onCropComplete}
                                        onZoomChange={setZoom}
                                        onRotationChange={setRotation}
                                        showGrid={false}
                                        cropShape="round"
                                    />
                                </div>
                                <div className="p-4 bg-white dark:bg-[#222] border-t border-gray-100 dark:border-[#333] space-y-4">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs font-bold text-gray-500 w-16">Zoom</span>
                                        <input
                                            type="range"
                                            value={zoom}
                                            min={1}
                                            max={3}
                                            step={0.1}
                                            aria-labelledby="Zoom"
                                            onChange={(e) => setZoom(Number(e.target.value))}
                                            className="w-full accent-[#E60023]"
                                        />
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs font-bold text-gray-500 w-16">Rotate</span>
                                        <input
                                            type="range"
                                            value={rotation}
                                            min={0}
                                            max={360}
                                            step={1}
                                            aria-labelledby="Rotation"
                                            onChange={(e) => setRotation(Number(e.target.value))}
                                            className="w-full accent-[#E60023]"
                                        />
                                    </div>
                                    <div className="flex justify-end gap-3 pt-2">
                                        <button 
                                            onClick={() => setIsCropping(false)}
                                            className="px-6 py-2.5 rounded-full font-bold text-sm bg-gray-100 dark:bg-[#333] text-[#111] dark:text-white"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            onClick={saveCroppedImage}
                                            className="px-6 py-2.5 rounded-full font-bold text-sm bg-[#E60023] text-white flex items-center gap-2"
                                        >
                                            <Check className="w-4 h-4" /> Done
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <form id="employeeForm" onSubmit={handleSave} className="flex flex-col md:flex-row gap-8">
                                {/* Left: Image Upload */}
                                <div className="w-full md:w-1/3 flex flex-col items-center justify-start pt-2">
                                    <div 
                                        className="relative w-40 h-40 group cursor-pointer" 
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        {previewUrl ? (
                                            <div className="w-full h-full relative">
                                                <img 
                                                    src={previewUrl} 
                                                    className="w-full h-full rounded-full object-cover border-4 border-[#F0F0F0] dark:border-[#333] shadow-sm" 
                                                    alt="Profile" 
                                                />
                                                <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Camera className="w-8 h-8 text-white" />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="w-full h-full rounded-full border-[3px] border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center text-gray-400 hover:text-[#E60023] hover:border-[#E60023] hover:bg-[#FFF0F0] dark:hover:bg-[#330000] transition-all bg-white dark:bg-[#222]">
                                                <Upload className="w-8 h-8 mb-2" />
                                                <span className="text-xs font-bold tracking-widest uppercase">Upload</span>
                                            </div>
                                        )}
                                        <div className="absolute bottom-0 right-0 p-2.5 bg-[#111] dark:bg-white text-white dark:text-black rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                                            <Edit2 className="w-4 h-4" />
                                        </div>
                                    </div>
                                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={onFileChange} />
                                    <p className="text-xs text-center text-gray-400 mt-4 font-medium px-4">
                                        Tap to upload. Supports zoom, rotate & crop.
                                    </p>
                                </div>

                                {/* Right: Inputs */}
                                <div className="w-full md:w-2/3 space-y-5">
                                    {/* STATUS TOGGLE */}
                                    <div className="bg-[#F9F9F9] dark:bg-[#222] p-4 rounded-[20px] flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${isOnline ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'}`}>
                                                <Power className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-[#111] dark:text-white">Account Status</p>
                                                <p className="text-xs text-gray-500">{isOnline ? 'Active - Can receive chats' : 'Inactive - No new chats'}</p>
                                            </div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input 
                                                type="checkbox" 
                                                className="sr-only peer"
                                                checked={isOnline}
                                                onChange={() => setIsOnline(!isOnline)}
                                            />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                        </label>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-3">Full name</label>
                                        <input 
                                            type="text" 
                                            required 
                                            className="pin-input" 
                                            placeholder="e.g. Rahul Patel"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-2 relative">
                                        <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-3">Commission Amount (₹)</label>
                                        <input 
                                            type="number" 
                                            className="pin-input" 
                                            placeholder="e.g. 50"
                                            value={commissionAmount}
                                            onChange={(e) => setCommissionAmount(e.target.value === '' ? '' : Number(e.target.value))}
                                        />
                                    </div>

                                    <div className="space-y-2 relative">
                                        <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-3">Job role</label>
                                        <button 
                                            type="button"
                                            className="w-full pin-input text-left flex justify-between items-center"
                                            onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                                        >
                                            <span className={role ? 'text-[#111] dark:text-white' : 'text-gray-500 font-normal'}>
                                                <span className="flex items-center gap-2">
                                                    <Briefcase className="w-4 h-4 text-gray-400" />
                                                    {role || 'Select job role'}
                                                </span>
                                            </span>
                                            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                        {isRoleDropdownOpen && (
                                            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#222] border border-gray-100 dark:border-[#333] rounded-[24px] shadow-xl z-20 max-h-48 overflow-y-auto p-2">
                                                {jobRoleOptions.map((opt) => (
                                                    <button
                                                        key={opt}
                                                        type="button"
                                                        className="w-full text-left px-4 py-3 hover:bg-[#F9F9F9] dark:hover:bg-[#333] rounded-[16px] text-[#111] dark:text-white font-semibold text-sm transition-colors"
                                                        onClick={() => {
                                                            setRole(opt);
                                                            setIsRoleDropdownOpen(false);
                                                        }}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2 relative">
                                        <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-3">Assign room</label>
                                        <button 
                                            type="button"
                                            className="w-full pin-input text-left flex justify-between items-center"
                                            onClick={() => setIsRoomDropdownOpen(!isRoomDropdownOpen)}
                                        >
                                            <span className={roomNumber ? 'text-[#111] dark:text-white' : 'text-gray-500 font-normal'}>
                                                 <span className="flex items-center gap-2">
                                                    <Key className="w-4 h-4 text-gray-400" />
                                                    {roomNumber ? `Room ${roomNumber}` : 'Select room number'}
                                                </span>
                                            </span>
                                            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isRoomDropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                        
                                        {/* Dropdown with Locking Logic */}
                                        {isRoomDropdownOpen && (
                                            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#222] border border-gray-100 dark:border-[#333] rounded-[24px] shadow-xl z-20 max-h-60 overflow-y-auto p-2">
                                                {roomOptions.map((opt) => {
                                                    return (
                                                        <button
                                                            key={opt}
                                                            type="button"
                                                            className={`w-full text-left px-4 py-3 rounded-[16px] text-sm transition-colors flex justify-between items-center hover:bg-[#F9F9F9] dark:hover:bg-[#333] text-[#111] dark:text-white font-semibold cursor-pointer ${roomNumber === opt ? 'bg-[#F0F0F0] dark:bg-[#333]' : ''}`}
                                                            onClick={() => {
                                                                setRoomNumber(opt);
                                                                setIsRoomDropdownOpen(false);
                                                            }}
                                                        >
                                                            <span>Room {opt}</span>
                                                            {roomNumber === opt && (
                                                                <Check className="w-4 h-4 text-[#E60023]" />
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                    

                                </div>
                            </form>
                        )}
                    </div>

                    {/* Footer */}
                    {!isCropping && (
                        <div className="p-6 md:p-8 border-t border-gray-100 dark:border-[#333] flex justify-end gap-3 bg-[#F9F9F9] dark:bg-[#111] flex-shrink-0">
                            <button 
                                onClick={closeFormModal}
                                className="px-8 py-3 rounded-full font-bold text-sm bg-[#E9E9E9] dark:bg-[#333] text-[#111] dark:text-white hover:bg-[#d1d1d1] dark:hover:bg-[#444] transition-colors"
                            >
                                Close
                            </button>
                            <button 
                                type="submit"
                                form="employeeForm"
                                className="px-8 py-3 rounded-full font-bold text-sm bg-[#E60023] hover:bg-[#ad081b] text-white shadow-md transition-all active:scale-[0.98]"
                            >
                                {isEditing ? 'Save changes' : 'Create account'}
                            </button>
                        </div>
                    )}
                </div>
            </div>,
            document.body
        )}

        {/* --- ROOM SETTINGS MODAL --- */}
        {isSettingsOpen && createPortal(
            <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white dark:bg-[#191919] rounded-[32px] w-full max-w-lg shadow-2xl relative animate-pop border border-transparent dark:border-[#333] flex flex-col">
                    <div className="p-6 md:p-8 border-b border-gray-100 dark:border-[#333] flex justify-between items-center">
                        <h3 className="text-2xl font-bold text-[#111] dark:text-white">Room Departments</h3>
                        <button onClick={() => setIsSettingsOpen(false)} className="p-2 bg-[#F5F5F5] dark:bg-[#333] rounded-full hover:bg-[#E9E9E9] dark:hover:bg-[#444] text-[#111] dark:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-6 md:p-8 overflow-y-auto max-h-[60vh] space-y-4">
                        <p className="text-sm font-medium text-gray-500 mb-4">Assign department names to specific room numbers. This name will appear in the Chats list instead of the room number.</p>
                        
                        {Object.entries(tempDepartmentMap).map(([room, deptName]) => (
                            <div key={room} className="flex items-center gap-3 bg-[#F9F9F9] dark:bg-[#222] p-3 rounded-[20px]">
                                <div className="text-sm font-bold text-[#wE60023] bg-[#FFF0F0] dark:bg-[#330000] px-3 py-1.5 rounded-[12px] flex-shrink-0 text-[#E60023]">
                                    Room {room}
                                </div>
                                <input 
                                    type="text" 
                                    className="flex-1 bg-transparent text-[#111] dark:text-white font-semibold text-sm outline-none px-2" 
                                    value={deptName}
                                    placeholder="Enter department name"
                                    onChange={(e) => setTempDepartmentMap(prev => ({...prev, [room]: e.target.value}))}
                                />
                                <button 
                                    onClick={() => {
                                        setTempDepartmentMap(prev => {
                                            const newMap = {...prev};
                                            delete newMap[room];
                                            return newMap;
                                        });
                                    }}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        
                        <div className="pt-4 mt-4 border-t border-gray-100 dark:border-[#333]">
                            <button
                                onClick={() => {
                                    // Add a new blank entry. We need a way to add a room number.
                                    // simpler logic: Just prompt for room number.
                                    const newRoom = prompt("Enter room number to define department for:");
                                    if (newRoom && newRoom.trim() !== '') {
                                        setTempDepartmentMap(prev => ({...prev, [newRoom.trim()]: 'New Department'}));
                                    }
                                }}
                                className="w-full py-3 bg-[#F9F9F9] dark:bg-[#333] hover:bg-[#E9E9E9] dark:hover:bg-[#444] rounded-[20px] text-sm font-bold text-[#111] dark:text-white transition-colors"
                            >
                                + Add room mapping
                            </button>
                        </div>
                    </div>
                    <div className="p-6 md:p-8 border-t border-gray-100 dark:border-[#333] flex justify-end gap-3 bg-[#F9F9F9] dark:bg-[#111] rounded-b-[32px]">
                        <button 
                            onClick={() => setIsSettingsOpen(false)}
                            className="px-6 py-3 rounded-full font-bold text-sm bg-[#E9E9E9] dark:bg-[#333] text-[#111] dark:text-white hover:bg-[#d1d1d1] dark:hover:bg-[#444] transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={() => {
                                updateDepartmentMap(tempDepartmentMap);
                                setIsSettingsOpen(false);
                            }}
                            className="px-6 py-3 rounded-full font-bold text-sm bg-[#E60023] hover:bg-[#ad081b] text-white shadow-md transition-all active:scale-[0.98]"
                        >
                            Save Settings
                        </button>
                    </div>
                </div>
            </div>,
            document.body
        )}
    </div>
  );
};

export default Employees;
