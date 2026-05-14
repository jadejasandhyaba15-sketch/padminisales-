
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Send, Search, Users, Shield, User, Briefcase, ShoppingBag, Loader2, CheckCircle, FileText, ArrowRight, Building, Landmark, Check, ArrowDown, Clock, Receipt as ReceiptIcon, Heart, ArrowLeft, Phone, Video, RefreshCw, Smartphone, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../utils/generators';

// --- CUSTOM RENDERERS ---

// Reusing the Official Blue Verified Badge from Employees page
const VerifiedBadge = () => (
  <svg 
    viewBox="0 0 24 24" 
    className="w-3 h-3 ml-1 flex-shrink-0 text-[#0095F6] inline-block align-middle" 
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="12" fill="currentColor" />
    <path d="M7 12.5L10 15.5L17 8.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CSLCard = ({ msg, isRight }: { msg: any, isRight: boolean }) => (
    <div className={`mt-2 rounded-[24px] border border-transparent shadow-sm p-4 w-60 cursor-pointer transition-colors pin-btn ${isRight ? 'bg-white/10 text-white' : 'bg-white dark:bg-[#222] text-[#111] dark:text-white'}`}>
        <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isRight ? 'bg-white/20 text-white' : 'bg-[#FFF0F0] dark:bg-[#330000] text-[#E60023]'}`}>Csl invoice</span>
            <FileText className={`w-3.5 h-3.5 ${isRight ? 'text-white/70' : 'text-gray-500'}`} />
        </div>
        <div className="text-lg font-semibold">#{msg.metadata?.billId}</div>
        <p className={`text-[10px] mt-1 ${isRight ? 'text-white/70' : 'text-gray-500'}`}>Tap to view full details</p>
    </div>
);

const VerificationSlips = ({ metadata, isRight }: { metadata: any, isRight: boolean }) => {
    if (!metadata || !metadata.bill) return null;
    const { senderName, receiverName } = metadata;
    const dateStr = new Date().toLocaleDateString('en-GB');

    return (
        <div className={`mt-3 flex flex-col gap-4 ${isRight ? 'opacity-95' : ''}`}>
            {/* 1. Vera Bill Slip (Tax Paid Receipt) */}
            <div className={`max-w-full w-80 shadow-md border border-gray-300 p-4 flex flex-col relative text-black shrink-0 ${isRight ? 'bg-[#fffff8]' : 'bg-[#fff]'} rounded-lg`}>
              {/* Header */}
              <div className="border-b-2 border-black pb-2 mb-2 flex justify-between items-center">
                <div className="w-8 h-8 rounded-full border-2 border-dashed border-gray-800 flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold">SMC</span>
                </div>
                <div className="text-center font-bold uppercase flex-1">
                  <p className="text-sm text-black">સુરત મહાનગરપાલિકા</p>
                  <p className="text-[10px] text-gray-800 font-medium">(મિલકત વેરા વિભાગ)</p>
                </div>
              </div>
              
              <h4 className="text-center text-[11px] font-bold underline mb-3 text-black">વસૂલાત રસીદ</h4>
              
              <div className="text-[11px] space-y-1.5 text-black">
                <div className="flex justify-between"><span className="font-semibold">Receipt No:</span> <span>TX-{Math.floor(Math.random() * 1000000)}</span></div>
                <div className="flex justify-between"><span className="font-semibold">Date:</span> <span>{dateStr}</span></div>
                <div className="flex justify-between"><span className="font-semibold">Tenement No:</span> <span>{Math.random().toString().substring(2, 6)}-{Math.random().toString().substring(2, 6)}-{Math.random().toString().substring(2, 6)}</span></div>
                <div className="mt-2">
                  <span className="font-semibold block mb-0.5">માલિક નું નામ:</span>
                  <p className="border-b-2 border-dotted border-gray-400 font-bold text-sm tracking-wide pb-0.5">{receiverName}</p>
                </div>
                <div className="mt-2 text-justify">
                  <span className="font-semibold block mb-0.5">સરનામું:</span>
                  <p className="border-b border-dotted border-gray-400 font-medium">{metadata.bill.receiverAddress || 'Saurashtra Society, Surat'}</p>
                </div>
                
                <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-300 font-bold bg-green-50 justify-between p-2 rounded">
                  <span>કુલ ભરેલ રકમ:</span>
                  <span className="text-sm">₹ {Math.floor(Math.random()*8000 + 2000).toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Stamp Watermark / Signature */}
              <div className="absolute right-4 top-1/2 -rotate-12 border-4 border-red-500 text-red-500 font-bold uppercase py-0.5 px-2 text-[14px] rounded opacity-40 tracking-wider">
                PAID / ચૂકવેલ
              </div>
              <div className="mt-5 flex justify-between items-end text-[9px] font-semibold italic text-gray-600">
                <div className="text-center">
                  <div className="text-xs mb-1 font-['Brush_Script_MT',cursive]">Sign1</div>
                  <div className="w-16 border-t border-black pt-0.5">કેશિયર ની સહી</div>
                </div>
                <div className="text-center">
                  <div className="text-xs mb-1 font-['Brush_Script_MT',cursive]">Sign2</div>
                  <div className="w-16 border-t border-black pt-0.5">વર્ડ ઓફિસર</div>
                </div>
              </div>
            </div>

            {/* 2. Mahanagarpalika Dakhlo (Assessment Extract) */}
            <div className={`max-w-full w-80 shadow-md border border-gray-300 p-4 flex flex-col relative text-black shrink-0 ${isRight ? 'bg-[#fffef2]' : 'bg-[#fcfcfc]'} rounded-lg`}>
              {/* Header */}
              <div className="border-b-2 border-gray-800 pb-2 mb-2 flex flex-col items-center gap-1">
                <div className="text-center font-bold uppercase flex-1 w-full">
                  <p className="text-[16px] tracking-wide text-blue-900 border-b border-blue-900/30 pb-1 mb-1">સુરત મહાનગરપાલિકા</p>
                  <p className="text-[11px] font-medium tracking-wider text-black">અપડેટેડ આકારણી પત્રકોની નકલ</p>
                </div>
              </div>
              
              <div className="text-[9px] flex justify-between mb-3 text-gray-700 font-medium">
                <span>જાવક નં: SMC/A/{Math.floor(Math.random()*9000)+1000}</span>
                <span>તારીખ: {dateStr}</span>
              </div>
              
              <p className="text-[11px] text-justify mb-4 leading-relaxed font-medium text-black">
                આથી પ્રમાણપત્ર આપવામાં આવે છે કે, શ્રી/શ્રીમતી <strong className="border-b border-dotted border-black px-1">{receiverName}</strong> ની માલિકીની મિલકત જેનું સરનામું <strong className="border-b border-dotted border-black px-1">
                {metadata.bill.receiverAddress || 'વરાછા, સુરત'}</strong> છે, તે મહાનગરપાલિકાના ચોપડે આજની તારીખે નોંધાયેલ છે. 
                અને તેનો મિલકત વેરો ભરેલ છે. કોઈ પણ જાતનો વેરો બાકી બોલતો નથી.
              </p>

              <table className="w-full text-[10px] border-collapse border border-gray-400 mb-4 bg-white text-black">
                <tbody>
                  <tr>
                    <td className="border border-gray-400 px-2 py-1 font-semibold bg-gray-50">મિલકત ક્રમાંક</td>
                    <td className="border border-gray-400 px-2 py-1 font-medium">{Math.floor(Math.random()*100000)}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-2 py-1 font-semibold bg-gray-50">વપરાશ પ્રકાર</td>
                    <td className="border border-gray-400 px-2 py-1 font-medium">રહેણાંક (Residential)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-2 py-1 font-semibold bg-gray-50">કુલ ક્ષેત્રફળ</td>
                    <td className="border border-gray-400 px-2 py-1 font-medium">{Math.floor(Math.random()*100 + 50)} વાર / {Math.floor(Math.random()*1000 + 500)} ચો.ફૂટ</td>
                  </tr>
                </tbody>
              </table>

              <div className="absolute right-4 bottom-12 rounded-full border-2 border-blue-600 text-blue-600 w-12 h-12 flex items-center justify-center text-[8px] font-bold text-center -rotate-12 opacity-30">
                SMC<br/>SEAL
              </div>
              
              <div className="mt-2 flex flex-col items-end text-[10px] font-bold">
                <div className="w-24 border-b border-dashed border-gray-600 mb-1"></div>
                <p>આકારણી અધિકારી</p>
                <p className="text-gray-600 font-normal text-[9px]">સુરત મહાનગરપાલિકા</p>
              </div>
            </div>

            {/* 3. Income Certificate (આવકનો દાખલો) */}
            <div className={`max-w-full w-80 shadow-md border-2 border-blue-900/10 p-5 flex flex-col relative text-black shrink-0 ${isRight ? 'bg-[#f4f7fa]' : 'bg-[#fefdf9]'} rounded-lg`}>
              {/* Emblem text layout */}
              <div className="text-center mb-3">
                <div className="mx-auto w-10 h-10 border-2 border-yellow-600 rounded-full flex items-center justify-center mb-1 bg-yellow-50">
                    <span className="text-yellow-700 text-[10px] font-bold">GOVT</span>
                </div>
                <h2 className="text-sm font-bold text-red-700">ગુજરાત સરકાર</h2>
                <p className="text-[10px] font-bold text-gray-800">મામલતદાર અને એક્ઝિક્યુટિવ મેજિસ્ટ્રેટ કચેરી</p>
              </div>

              <div className="flex justify-center mb-4">
                <h3 className="font-bold text-[12px] bg-red-100 text-red-800 px-4 py-1 rounded inline-block border border-red-200">
                  આવકનું પ્રમાણપત્ર
                </h3>
              </div>

              <div className="text-[9px] flex justify-between mb-3 text-gray-600 font-bold">
                <span>પ્રમાણપત્ર નં: આવક/{new Date().getFullYear()}/{Math.floor(Math.random()*90000)+10000}</span>
                <span>તારીખ: {dateStr}</span>
              </div>

              <div className="text-[11px] leading-[1.8] text-justify mb-6 mb-2 text-black">
                આથી પ્રમાણપત્ર આપવામાં આવે છે કે, <strong>શ્રી/શ્રીમતી <span className="underline decoration-dotted px-1">{receiverName}</span></strong> રહેવાસી <strong><span className="underline decoration-dotted px-1">{metadata.bill.receiverAddress?.slice(0,40) || 'સુરત'}</span></strong>, 
                તાલુકો: સુરત સિટી, જીલ્લો: સુરત રૂબરૂ આવીને રજૂ કરેલ પુરાવા અને તલાટી કમ મંત્રી શ્રી ના અહેવાલ આધારે, 
                તેમની અને તેમના કુટુંબની તમામ સ્ત્રોત માંથી થતી વાર્ષિક આવક 
                <span className="font-extrabold text-[12px] bg-yellow-100 px-2 mx-1 border border-yellow-300 rounded whitespace-nowrap">રૂ. {Math.floor(Math.random()*4 + 3)},00,000/-</span> 
                (અંકે રૂપિયા {["ત્રણ","ચાર","પાંચ","છ"][Math.floor(Math.random()*4)]} લાખ પુરા) થાય છે.
              </div>

              <div className="flex justify-between items-end mt-4 relative">
                <div className="text-[9px] text-gray-500 border border-gray-300 p-1.5 rounded bg-white">
                  Place: SURAT<br/>Valid for: 3 Years
                </div>

                <div className="relative text-center w-24">
                  {/* Seal Watermark */}
                  <div className="absolute -top-6 -left-6 w-16 h-16 rounded-full border border-red-500/50 flex flex-col items-center justify-center opacity-30 rotate-[15deg]">
                    <span className="text-[5px] font-bold text-red-500">MAMLATDAR</span>
                    <span className="text-[5px] text-red-500">SURAT</span>
                  </div>
                  {/* fake signature */}
                  <div className="mb-1 text-red-600 text-[16px] font-['Brush_Script_MT',cursive] -rotate-12 italic opacity-80 z-10 relative">M. Officer</div>
                  <div className="w-full border-t border-black pt-1 z-10 relative text-black">
                    <p className="text-[10px] font-bold">મામલતદાર શ્રી</p>
                    <p className="text-[8px]">સુરત સિટી</p>
                  </div>
                </div>
              </div>
            </div>
        </div>
    );
};

const ReceiptCard = ({ bill }: { bill: any }) => {
    if (!bill) return (
        <div className="mt-2 w-48 h-20 bg-[#F9F9F9] dark:bg-[#282828] rounded-[24px] flex items-center justify-center border border-transparent dark:border-[#333] text-gray-500 text-xs font-medium">
            No bill data
        </div>
    );

    return (
        <div className="mt-2 w-72 bg-white dark:bg-[#282828] rounded-[24px] shadow-sm border border-[#E9E9E9] dark:border-[#333] overflow-hidden relative animate-pop text-left">
             <div className="h-1.5 bg-[#E60023]"></div>
             
             <div className="p-4">
                 <div className="flex justify-between items-start mb-3 border-b border-[#F0F0F0] dark:border-[#333] pb-2">
                     <div>
                         <div className="flex items-center gap-1 text-[#E60023] font-semibold text-[10px] tracking-wide mb-0.5">
                            <ReceiptIcon className="w-3 h-3" /> Invoice
                         </div>
                         <div className="text-xs text-gray-500 font-medium">#{bill.id}</div>
                     </div>
                     <div className="text-right">
                         <div className="text-[10px] text-gray-500">Date</div>
                         <div className="text-xs font-medium text-[#111] dark:text-gray-300">{new Date(bill.timestamp).toLocaleDateString()}</div>
                     </div>
                 </div>

                 <div className="flex justify-between mb-3 text-[10px] text-gray-500 dark:text-gray-400">
                     <div>
                         <span className="block font-semibold text-[#111] dark:text-gray-300">From</span>
                         <span className="truncate w-24 block font-medium">{bill.senderName}</span>
                     </div>
                     <div className="text-right">
                         <span className="block font-semibold text-[#111] dark:text-gray-300">To</span>
                         <span className="truncate w-24 block font-medium">{bill.receiverName}</span>
                     </div>
                 </div>

                 <div className="bg-[#F9F9F9] dark:bg-[#1a1a1a] rounded-[12px] p-2.5 mb-3 border border-transparent dark:border-[#333]">
                     {bill.items.map((item: any, idx: number) => (
                         <div key={idx} className="flex justify-between text-xs mb-1 last:mb-0">
                             <span className="text-[#111] dark:text-gray-300 font-medium truncate w-36">{item.name}</span>
                             <span className="font-medium text-gray-600 dark:text-gray-500">{formatCurrency(item.price)}</span>
                         </div>
                     ))}
                 </div>

                 <div className="border-t border-dashed border-gray-300 dark:border-[#444] pt-2 mt-1">
                     <div className="flex justify-between items-center">
                         <span className="text-[10px] font-semibold text-gray-600 dark:text-gray-400">Total</span>
                         <span className="text-lg font-semibold text-[#111] dark:text-white tracking-tight">{formatCurrency(bill.totalAmount)}</span>
                     </div>
                 </div>
             </div>
        </div>
    );
};


const GujaratiSignature = ({ name }: { name: string }) => {
    const displayName = name.split(' ')[0];
    return (
        <div className="mt-2 p-3 bg-white dark:bg-[#282828] border-2 border-dashed border-gray-300 dark:border-[#444] rounded-[20px] w-40 transform rotate-[-2deg] hover:rotate-0 transition-transform">
             <div className="text-2xl text-[#111] dark:text-gray-200 text-center" style={{ fontFamily: '"Noto Sans Gujarati", serif' }}>
                {displayName}
             </div>
             <p className="text-[8px] text-center mt-1 text-gray-400 dark:text-gray-500 font-semibold">Verified signature</p>
        </div>
    );
};

const SignatureVerifyAnim = () => {
    const [done, setDone] = useState(false);
    useEffect(() => { const t = setTimeout(() => setDone(true), 4000); return () => clearTimeout(t); }, []);
    
    if (!done) {
        return (
            <div className="mt-2 flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-2 rounded-full border border-transparent dark:border-yellow-800 w-fit">
                <Loader2 className="w-3.5 h-3.5 text-yellow-600 dark:text-yellow-500 animate-spin" />
                <span className="text-[10px] font-semibold text-yellow-700 dark:text-yellow-500">Verifying...</span>
            </div>
        );
    }
    return (
        <div className="mt-2 flex items-center gap-2 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-full border border-transparent dark:border-green-800 w-fit animate-in zoom-in">
            <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-500" />
            <span className="text-[10px] font-semibold text-green-700 dark:text-green-500">Matched</span>
        </div>
    );
};

const BillBreakdown = ({ data }: { data: any }) => (
    <div className="mt-2 w-64 bg-white dark:bg-[#191919] border border-transparent dark:border-[#333] rounded-[24px] overflow-hidden shadow-sm text-xs font-medium animate-pop text-left">
        <div className="bg-[#E9E9E9] dark:bg-[#111] p-2.5 font-semibold text-[#111] dark:text-gray-300 text-center text-[10px]">Bill summary</div>
        <div className="p-3 space-y-1.5">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Base amount</span>
                <span>{formatCurrency(data.total)}</span>
            </div>
            <div className="flex justify-between text-[#E60023] font-medium">
                <span>Sandhiya tax</span>
                <span>+{formatCurrency(data.sandhiyaTax)}</span>
            </div>
            <div className="flex justify-between text-purple-600 dark:text-purple-400 font-medium">
                <span>Pathan tax</span>
                <span>+{formatCurrency(data.pathanTax)}</span>
            </div>
             <div className="flex justify-between text-blue-600 dark:text-blue-400 font-medium">
                <span>Bank charge</span>
                <span>+{formatCurrency(data.bankCharge)}</span>
            </div>
            <div className="border-t border-gray-100 dark:border-[#333] pt-2 flex justify-between text-sm font-semibold text-[#111] dark:text-white">
                <span>Total</span>
                <span>{formatCurrency(data.finalTotal)}</span>
            </div>
        </div>
    </div>
);

// New OTP Request Animation (Employee side) - UPDATED with logic to stop animating when done
const OTPRequestAnim = ({ isLast }: { isLast: boolean }) => {
    // If it is the last message, we show the active pulsing animation
    // If it is NOT the last message (customer has replied), we show a static "Sent" state
    if (isLast) {
        return (
            <div className="mt-2 flex items-center gap-2 bg-[#F9F9F9] dark:bg-[#282828] px-4 py-3 rounded-[20px] w-fit animate-pulse border border-transparent dark:border-[#333]">
                <Smartphone className="w-4 h-4 text-[#E60023]" />
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">Requesting OTP from customer...</span>
            </div>
        );
    }
    
    return (
        <div className="mt-2 flex items-center gap-2 bg-[#F9F9F9] dark:bg-[#282828] px-4 py-3 rounded-[20px] w-fit border border-transparent dark:border-[#333] opacity-70">
            <CheckCircle className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">OTP Request Sent</span>
        </div>
    );
};

const OTPVerifyAnim = () => {
    const [done, setDone] = useState(false);
    useEffect(() => { const t = setTimeout(() => setDone(true), 2500); return () => clearTimeout(t); }, []);
    
    if(!done) {
        return (
            <div className="mt-2 flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-2 rounded-full w-fit">
                <Loader2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-500 animate-spin" />
                <span className="text-[10px] font-semibold text-blue-700 dark:text-blue-400">Checking OTP...</span>
            </div>
        );
    }
    return (
        <div className="mt-2 flex items-center gap-2 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-full w-fit animate-in zoom-in">
             <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-500" />
             <span className="text-[10px] font-semibold text-green-700 dark:text-green-500">Verified</span>
        </div>
    );
};

// Updated: Finance Workflow Animation (Pending -> Success)
const FinanceWorkflowAnim = () => {
    const [status, setStatus] = useState<'pending' | 'success'>('pending');

    useEffect(() => {
        // Automatically switch to success after 7 seconds (matching the generator logic)
        const t = setTimeout(() => {
            setStatus('success');
        }, 7000);
        return () => clearTimeout(t);
    }, []);

    if (status === 'pending') {
        return (
            <div className="my-4 mx-auto w-full max-w-sm bg-[#111] dark:bg-black rounded-[24px] p-6 shadow-2xl relative overflow-hidden animate-pop">
                 <div className="absolute top-0 right-0 p-16 bg-purple-600 dark:bg-purple-900 rounded-full mix-blend-overlay filter blur-3xl opacity-30"></div>
                 
                 <div className="flex flex-col items-center text-center relative z-10">
                     <div className="w-12 h-12 bg-[#222] dark:bg-gray-900 rounded-full flex items-center justify-center mb-3 relative">
                         <Landmark className="w-6 h-6 text-purple-400" />
                         <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border-2 border-[#111] animate-pulse"></div>
                     </div>
                     
                     <h3 className="text-white font-semibold text-lg mb-0.5">Approval pending</h3>
                     <p className="text-gray-400 dark:text-gray-500 text-xs mb-4 font-medium">Forwarded to Finance (Room 210)</p>
                     
                     <div className="w-full bg-[#222] dark:bg-gray-900 h-1.5 rounded-full overflow-hidden mb-2">
                         <div className="h-full bg-purple-500 dark:bg-purple-600 w-2/3 animate-[shimmer_2s_infinite]"></div>
                     </div>
                 </div>
            </div>
        );
    }

    return (
        <div className="my-4 mx-auto w-full max-w-sm bg-green-50 dark:bg-green-900/10 rounded-[24px] p-6 shadow-sm relative overflow-hidden animate-in zoom-in duration-500 border border-green-200 dark:border-green-900/30">
             <div className="flex flex-col items-center text-center relative z-10">
                 <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mb-3">
                     <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-500" />
                 </div>
                 
                 <h3 className="text-green-900 dark:text-green-100 font-bold text-lg mb-0.5">Approved</h3>
                 <p className="text-green-700 dark:text-green-300 text-xs font-medium">Verified by Room 210</p>
             </div>
        </div>
    );
};

// New Approving Process Animation (Room 210)
const ApprovingProcessAnim = () => {
    const [done, setDone] = useState(false);
    useEffect(() => { const t = setTimeout(() => setDone(true), 2500); return () => clearTimeout(t); }, []);

    if (!done) {
        return (
            <div className="mt-2 flex items-center gap-3 bg-purple-50 dark:bg-purple-900/20 px-4 py-3 rounded-[20px] w-fit border border-transparent dark:border-purple-800">
                <Loader2 className="w-4 h-4 text-purple-600 dark:text-purple-400 animate-spin" />
                <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">Approving invoice details...</span>
            </div>
        );
    }

    return (
        <div className="mt-2 flex items-center gap-3 bg-green-50 dark:bg-green-900/20 px-4 py-3 rounded-[20px] w-fit border border-transparent dark:border-green-800 animate-in zoom-in">
            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-500" />
            <span className="text-xs font-semibold text-green-700 dark:text-green-300">Invoice Approved</span>
        </div>
    );
};

const BankSuccess = () => (
    <div className="mt-2 flex items-center gap-3 bg-green-50 dark:bg-green-900/30 p-3 rounded-[20px] w-fit animate-[bounceIn_0.5s]">
        <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center shadow-sm">
             <Check className="w-4 h-4 text-white" strokeWidth={3} />
        </div>
        <div>
             <div className="text-xs font-semibold text-green-800 dark:text-green-400">Payment verified</div>
             <div className="text-[9px] text-green-600 dark:text-green-600 font-medium">Transaction complete</div>
        </div>
    </div>
);

// --- NEW ANIMATIONS ---

const RoundLoaderAnim = () => (
    <div className="flex flex-col items-center justify-center py-10 w-full animate-in fade-in zoom-in duration-300">
        <div className="relative w-16 h-16">
             <div className="absolute inset-0 border-4 border-gray-200 dark:border-[#333] rounded-full"></div>
             <div className="absolute inset-0 border-4 border-[#E60023] rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="mt-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Closing transaction...</p>
    </div>
);

const NextOrderAnim = () => (
    <div className="flex flex-col items-center justify-center py-20 w-full animate-in slide-in-from-bottom-10 fade-in duration-500">
        <div className="bg-[#111] dark:bg-white text-white dark:text-[#111] px-8 py-4 rounded-full shadow-2xl transform transition-transform hover:scale-105">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                Next Order Hire
                <ArrowRight className="w-6 h-6 animate-pulse" />
            </h2>
        </div>
        <p className="mt-3 text-xs text-gray-400 font-medium">Preparing queue...</p>
    </div>
);

// --- DALAL / BROKER ANIMATIONS ---

const DalalVerifiedAnim = () => (
    <div className="mt-2 flex items-center gap-3 bg-blue-50 dark:bg-blue-900/20 px-4 py-3 rounded-[20px] w-fit border border-transparent dark:border-blue-800 animate-in zoom-in">
        <Shield className="w-4 h-4 text-blue-600 dark:text-blue-500" />
        <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">Dalal Identity Verified</span>
    </div>
);

const DalalFeeCard = ({ amount }: { amount: number }) => (
    <div className="mt-2 w-60 bg-gradient-to-br from-[#111] to-[#333] dark:from-[#000] dark:to-[#222] text-white rounded-[24px] p-4 shadow-lg animate-pop">
        <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
                <p className="text-[10px] text-gray-300 font-medium uppercase tracking-wider">Brokerage Fee</p>
                <p className="text-sm font-bold">Abdul Pathan Dalali</p>
            </div>
        </div>
        <div className="flex justify-between items-end border-t border-white/10 pt-3">
            <span className="text-xs text-gray-400">Amount</span>
            <span className="text-xl font-bold tracking-tight">{formatCurrency(amount)}</span>
        </div>
    </div>
);

// --- MAIN CHATS COMPONENT ---

const Chats: React.FC = () => {
  const { messages, employees, typingUsers, departmentMap } = useApp();
  const [activeChannel, setActiveChannel] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');

  // Group messages by channel
  const groupedMessages = useMemo(() => {
     const groups: { [key: string]: typeof messages } = {};
     messages.forEach(msg => {
         if (!groups[msg.channel]) groups[msg.channel] = [];
         groups[msg.channel].push(msg);
     });
     return groups;
  }, [messages]);

  // Get list of channels (Rooms)
  const channels = useMemo(() => {
      // ONLY show rooms that are currently selected by employees
      const empRooms = employees.map(e => e.roomNumber).filter(Boolean) as string[];
      const list = Array.from(new Set(empRooms));
      
      // Ensure '210' (Finance) is at top if exists, then sorted by room number
      return list.sort((a, b) => {
          if (a === '210') return -1;
          if (b === '210') return 1;
          return a.localeCompare(b);
      });
  }, [employees]);

  useEffect(() => {
      // Auto-select first channel on desktop if none selected
      if (!activeChannel && channels.length > 0 && window.innerWidth >= 768) {
          setActiveChannel(channels[0]);
      }
  }, [channels, activeChannel]);

  const isAtBottom = useRef<boolean>(true);
  const prevChannel = useRef<string | null>(activeChannel);

  const handleScroll = () => {
      if (scrollRef.current) {
          const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
          // relaxed threshold for mobile
          isAtBottom.current = scrollHeight - scrollTop - clientHeight < 150;
      }
  };

  useEffect(() => {
      if (scrollRef.current) {
          if (isAtBottom.current || activeChannel !== prevChannel.current) {
              // Only auto-scroll if already at the bottom or just switched rooms
              scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
          }
      }
      prevChannel.current = activeChannel;
  }, [messages, activeChannel]);

  const handleChannelSelect = (channel: string) => {
      setActiveChannel(channel);
      setMobileView('chat');
  };

  const currentMessages = activeChannel ? groupedMessages[activeChannel] || [] : [];
  const currentTyping = activeChannel ? typingUsers[activeChannel] : null;

  // Helper to get room name
  const getRoomName = (ch: string) => {
      if (departmentMap && departmentMap[ch]) {
          return departmentMap[ch];
      }
      return `Room ${ch}`;
  };

  // Helper to get active employee for a room
  const getEmployeeForRoom = (roomId: string) => {
      return employees.find(e => e.roomNumber === roomId);
  };

  // Helper to get last message for preview
  const getLastMessage = (ch: string) => {
      const msgs = groupedMessages[ch];
      if (!msgs || msgs.length === 0) return 'No messages';
      const last = msgs[msgs.length - 1];
      
      if (last.messageType === 'round_loader') return 'Processing...';
      if (last.messageType === 'next_order_hire') return 'Next order...';
      if (last.messageType === 'csl_intro') return 'Starting new invoice...';
      if (last.messageType === 'receipt_anim') return 'Receipt Generated';
      if (last.messageType === 'dalal_fee_card') return 'Dalali Fee Applied';
      return last.text;
  };

  // Get current active employee if a channel is selected
  const activeEmployee = activeChannel ? getEmployeeForRoom(activeChannel) : null;

  return (
    <div className="h-full flex bg-white dark:bg-[#111111] overflow-hidden rounded-[32px] md:rounded-none">
        
        {/* --- LEFT SIDEBAR (Channel List) --- */}
        <div className={`
            flex-col w-full md:w-80 lg:w-96 border-r border-transparent dark:border-[#333] bg-[#F9F9F9] dark:bg-[#111]
            ${mobileView === 'list' ? 'flex' : 'hidden md:flex'}
        `}>
            <div className="p-6 pb-2">
                <h2 className="text-2xl font-bold text-[#111] dark:text-white mb-4">Messages</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search rooms..." 
                        className="w-full bg-white dark:bg-[#222] h-10 pl-10 pr-4 rounded-full text-sm font-medium outline-none border-none focus:ring-1 focus:ring-[#E60023]"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
                {channels.map(ch => {
                    const roomEmp = getEmployeeForRoom(ch);
                    
                    return (
                        <button
                            key={ch}
                            onClick={() => handleChannelSelect(ch)}
                            className={`w-full flex items-center p-3 rounded-[20px] transition-all duration-200 group
                                ${activeChannel === ch 
                                    ? 'bg-white dark:bg-[#222] shadow-sm scale-[1.02]' 
                                    : 'hover:bg-white/50 dark:hover:bg-[#222]/50'
                                }
                            `}
                        >
                            {/* Room Avatar: Show Employee Image if assigned, else fallback icons */}
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 mr-3 text-white font-bold text-lg shadow-sm overflow-hidden
                                ${ch === '210' ? 'bg-[#7B61FF]' : ch === '260' ? 'bg-[#111]' : 'bg-[#E60023]'}
                            `}>
                                {roomEmp?.imageUrl ? (
                                    <img src={roomEmp.imageUrl} alt={roomEmp.name} className="w-full h-full object-cover" />
                                ) : (
                                    ch === '210' ? <Shield className="w-5 h-5" /> : ch.slice(0,2)
                                )}
                            </div>

                            <div className="flex-1 text-left min-w-0">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <h3 className={`text-sm font-bold truncate flex items-center gap-1.5 ${activeChannel === ch ? 'text-[#111] dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                                        {getRoomName(ch)}
                                        {roomEmp && roomEmp.isOnline === false && (
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" title="Employee Offline"></span>
                                        )}
                                    </h3>
                                    <span className="text-[10px] text-gray-400 font-medium">
                                        {groupedMessages[ch]?.length > 0 
                                          ? new Date(groupedMessages[ch][groupedMessages[ch].length-1].timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
                                          : ''}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate font-medium">
                                    {typingUsers[ch] ? (
                                        <span className="text-[#E60023] animate-pulse">Typing...</span>
                                    ) : getLastMessage(ch)}
                                </p>
                            </div>
                        </button>
                    );
                })}
                {channels.length === 0 && (
                    <div className="text-center mt-10 text-gray-400">
                        <Users className="w-12 h-12 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">No active chats</p>
                    </div>
                )}
            </div>
        </div>

        {/* --- RIGHT MAIN CHAT --- */}
        <div className={`
            flex-1 flex flex-col bg-white dark:bg-[#111111] relative overflow-hidden
            ${mobileView === 'chat' ? 'flex' : 'hidden md:flex'}
        `}>
            {activeChannel ? (
                <>
                    {/* Header: Fixed Height, Flex-none (No Sticky) */}
                    <div className="h-16 flex-none border-b border-[#F0F0F0] dark:border-[#333] flex items-center px-4 md:px-6 justify-between bg-white dark:bg-[#111111] z-10">
                        <div className="flex items-center">
                            <button 
                                onClick={() => setMobileView('list')}
                                className="md:hidden mr-3 p-2 -ml-2 text-gray-600 dark:text-gray-400"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                            <div className="relative">
                                {/* Header Avatar: Show Active Room Employee Image */}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm overflow-hidden
                                    ${activeChannel === '210' ? 'bg-[#7B61FF]' : activeChannel === '260' ? 'bg-[#111]' : 'bg-[#E60023]'}
                                `}>
                                    {activeEmployee?.imageUrl ? (
                                        <img src={activeEmployee.imageUrl} alt={activeEmployee.name} className="w-full h-full object-cover" />
                                    ) : (
                                        activeChannel === '210' ? <Shield className="w-5 h-5" /> : <Users className="w-5 h-5" />
                                    )}
                                </div>
                                {activeChannel !== '210' && (
                                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-[#111] rounded-full"></div>
                                )}
                            </div>
                            <div className="ml-3">
                                <h3 className="font-bold text-[#111] dark:text-white text-base">
                                    {getRoomName(activeChannel)}
                                </h3>
                                {/* UPDATED SUBTITLE: Shows Role and Room Number */}
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium flex items-center">
                                    {activeEmployee ? `${activeEmployee.role} • Room ${activeEmployee.roomNumber}` : `Room ${activeChannel}`}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                             <button className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-[#222] text-gray-400 transition-colors">
                                 <Phone className="w-5 h-5" />
                             </button>
                             <button className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-[#222] text-gray-400 transition-colors">
                                 <Video className="w-5 h-5" />
                             </button>
                        </div>
                    </div>

                    {/* Messages Area: Flex-1 to fill space, Overflow-y-auto to scroll */}
                    <div className="flex-1 overflow-y-auto min-h-0 p-4 space-y-6 custom-scrollbar bg-white dark:bg-[#111111]" ref={scrollRef} onScroll={handleScroll}>
                        {activeEmployee && activeEmployee.isOnline === false && (
                            <div className="sticky top-0 z-10 w-full bg-red-500 text-white text-sm font-bold text-center py-2 px-4 rounded-xl shadow-md mb-4 flex items-center justify-center gap-2">
                                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                                <span>Room Closing - Employee is Offline. No processes will happen.</span>
                            </div>
                        )}

                        {currentMessages.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                <RefreshCw className="w-8 h-8 animate-spin mb-2 opacity-50" />
                                <p className="text-xs">Connecting...</p>
                            </div>
                        )}

                        {currentMessages.map((msg, index) => {
                            // Render Full Screen Animations separately
                            if (msg.messageType === 'round_loader') {
                                return <RoundLoaderAnim key={msg.id} />;
                            }
                            if (msg.messageType === 'next_order_hire') {
                                return <NextOrderAnim key={msg.id} />;
                            }

                            const isRight = !msg.isEmployee && msg.senderId !== 'system';
                            const isLast = index === currentMessages.length - 1;
                            
                            // Find employee object if it is an employee message
                            const employee = employees.find(e => e.id === msg.senderId || e.name === msg.senderName);

                            return (
                                <div key={msg.id} className={`flex ${isRight ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                                    
                                    {/* EMPLOYEE AVATAR (LEFT) */}
                                    {!isRight && (
                                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-[#333] flex-shrink-0 mr-2 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300 self-end mb-1 overflow-hidden">
                                            {employee && employee.imageUrl ? (
                                                <img src={employee.imageUrl} alt={employee.name} className="w-full h-full object-cover" />
                                            ) : (
                                                msg.senderName.charAt(0)
                                            )}
                                        </div>
                                    )}
                                    
                                    <div className={`max-w-[85%] md:max-w-[65%] flex flex-col ${isRight ? 'items-end' : 'items-start'}`}>
                                        
                                        {/* NAME LABEL (BOTH SIDES NOW) */}
                                        <div className={`flex items-center mb-1 ${isRight ? 'mr-3 justify-end' : 'ml-3'}`}>
                                            <p className="text-[10px] text-gray-400 font-semibold">{msg.senderName}</p>
                                            {/* Only show badge for employees */}
                                            {!isRight && msg.isEmployee && <VerifiedBadge />}
                                        </div>

                                        {/* BUBBLE */}
                                        <div className={`px-5 py-3 text-sm font-medium shadow-sm relative group text-left
                                            ${isRight 
                                                ? 'bg-[#E60023] text-white rounded-[20px] rounded-br-[4px]' 
                                                : 'bg-[#F0F0F0] dark:bg-[#222] text-[#111] dark:text-white rounded-[20px] rounded-bl-[4px]'
                                            }
                                        `}>
                                            {msg.text}

                                            {/* Rich Content Renderers */}
                                            {msg.messageType === 'csl_intro' && <CSLCard msg={msg} isRight={isRight} />}
                                            {msg.messageType === 'verification_slips' && <VerificationSlips metadata={msg.metadata} isRight={isRight} />}
                                            {msg.messageType === 'receipt_anim' && <ReceiptCard bill={msg.metadata?.bill} />}
                                            {msg.messageType === 'signature_req' && <div className="mt-2 text-xs italic opacity-70">Waiting for signature...</div>}
                                            {msg.messageType === 'signature_submission' && <GujaratiSignature name={msg.senderName} />}
                                            {msg.messageType === 'signature_verify_anim' && <SignatureVerifyAnim />}
                                            {msg.messageType === 'bill_breakdown' && <BillBreakdown data={msg.metadata?.breakdown} />}
                                            
                                            {/* UPDATED ANIMATIONS */}
                                            {msg.messageType === 'otp_req' && <OTPRequestAnim isLast={isLast} />}
                                            {msg.messageType === 'otp_verify_anim' && <OTPVerifyAnim />}
                                            {msg.messageType === 'bank_verification_waiting' && <FinanceWorkflowAnim />}
                                            {msg.messageType === 'approving_anim' && <ApprovingProcessAnim />}
                                            
                                            {/* DALAL ANIMATIONS */}
                                            {msg.messageType === 'dalal_verified' && <DalalVerifiedAnim />}
                                            {msg.messageType === 'dalal_fee_card' && <DalalFeeCard amount={msg.metadata?.amount || 0} />}

                                            {msg.messageType === 'bank_verification_success' && <BankSuccess />}
                                            {msg.messageType === 'finance_approval' && (
                                                <div className="mt-2 bg-[#7B61FF]/10 border border-[#7B61FF]/30 p-3 rounded-[16px] flex items-center gap-3">
                                                    <Shield className="w-5 h-5 text-[#7B61FF]" />
                                                    <div>
                                                        <div className="text-xs font-bold text-[#7B61FF]">Officially approved</div>
                                                        <div className="text-[10px] text-gray-500 dark:text-gray-400">Payment id: {msg.metadata?.billId}</div>
                                                    </div>
                                                </div>
                                            )}

                                        </div>
                                        
                                        {/* TIME */}
                                        <p className={`text-[9px] text-gray-300 dark:text-gray-600 mt-1 ${isRight ? 'text-right mr-1' : 'ml-1'}`}>
                                            {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                        </p>
                                    </div>

                                    {/* CUSTOMER AVATAR (RIGHT) - NEW */}
                                    {isRight && (
                                         <div className="w-8 h-8 rounded-full bg-[#FFE5E5] dark:bg-[#330000] border border-[#ffcccc] dark:border-[#550000] flex-shrink-0 ml-2 flex items-center justify-center text-xs font-bold text-[#E60023] self-end mb-1 overflow-hidden">
                                            {msg.senderName ? msg.senderName.charAt(0).toUpperCase() : 'U'}
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {currentTyping && (
                            <div className="flex justify-start animate-pulse">
                                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-[#333] mr-2 flex items-center justify-center text-xs self-end mb-1">
                                    ...
                                </div>
                                <div className="bg-[#F0F0F0] dark:bg-[#222] rounded-[20px] rounded-bl-[4px] px-4 py-3 flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area: Added safe-area padding at bottom */}
                    <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] flex-none bg-white dark:bg-[#111] border-t border-[#F0F0F0] dark:border-[#333]">
                        <div className="flex items-center gap-3 max-w-4xl mx-auto">
                            <button className="p-2 bg-[#F0F0F0] dark:bg-[#222] rounded-full text-gray-500 hover:text-[#E60023] transition-colors">
                                <FileText className="w-5 h-5" />
                            </button>
                            <div className="flex-1 relative">
                                <input 
                                    type="text" 
                                    placeholder="Type a message..." 
                                    disabled
                                    className="w-full bg-[#F9F9F9] dark:bg-[#222] h-12 rounded-full pl-5 pr-12 outline-none text-sm font-medium text-gray-500 cursor-not-allowed"
                                />
                                <button className="absolute right-2 top-2 w-8 h-8 bg-[#E60023] rounded-full flex items-center justify-center text-white shadow-sm opacity-50 cursor-not-allowed">
                                    <Send className="w-4 h-4 ml-0.5" />
                                </button>
                            </div>
                        </div>
                        <p className="text-center text-[10px] text-gray-400 mt-2 font-medium">
                            Only automated system messages are active in demo mode.
                        </p>
                    </div>

                </>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-[#F9F9F9] dark:bg-[#111]">
                    <div className="w-24 h-24 bg-[#E9E9E9] dark:bg-[#222] rounded-full flex items-center justify-center mb-6 animate-pop">
                        <Users className="w-10 h-10 text-gray-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#111] dark:text-white mb-2">Select a conversation</h2>
                    <p className="text-gray-500 max-w-xs">Choose a room from the left to monitor live sales verifications.</p>
                </div>
            )}
        </div>
    </div>
  );
};

export default Chats;
