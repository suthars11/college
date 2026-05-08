import React, { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

const FeeStructures = () => {
    const printRef = useRef();
    const classes = ['Nursery', 'Class 1', 'Class 5', 'Class 10', 'Class 12'];

    const [feeData, setFeeData] = useState({
        selectedClass: 'Class 1',
        academicYear: '2026-27',
        totalFee: 60000,
        installments: [15000, 15000, 15000, 15000]
    });

    // Handle input changes and auto-calculate installments
    const handleTotalFeeChange = (value) => {
        const amount = parseFloat(value) || 0;
        const perTerm = amount / 4;
        setFeeData({
            ...feeData,
            totalFee: amount,
            installments: [perTerm, perTerm, perTerm, perTerm]
        });
    };

    const handleInstallmentChange = (index, value) => {
        const newInstallments = [...feeData.installments];
        newInstallments[index] = parseFloat(value) || 0;
        setFeeData({ ...feeData, installments: newInstallments });
    };

    const handlePrint = useReactToPrint({
        content: () => printRef.current,
        documentTitle: `Fee_Structure_${feeData.selectedClass}`,
    });

    const currentTotal = feeData.installments.reduce((a, b) => a + b, 0);

    return (
        <div className="max-w-5xl mx-auto p-4 space-y-8">
            {/* Configuration Section */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-100">
                <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight">Fee Configuration</h3>
                    <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">Admin Portal</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-500 ml-1">Select Grade</label>
                        <select
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            value={feeData.selectedClass}
                            onChange={(e) => setFeeData({ ...feeData, selectedClass: e.target.value })}
                        >
                            {classes.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-500 ml-1">Academic Cycle</label>
                        <input
                            type="text"
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            value={feeData.academicYear}
                            onChange={(e) => setFeeData({ ...feeData, academicYear: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-500 ml-1">Annual Tuition Fee (₹)</label>
                        <input
                            type="number"
                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-blue-600"
                            value={feeData.totalFee}
                            onChange={(e) => handleTotalFeeChange(e.target.value)}
                        />
                    </div>
                </div>

                {/* Installment Logic */}
                <div className="mt-10 p-6 bg-slate-900 rounded-3xl text-white">
                    <div className="flex items-center justify-between mb-6">
                        <h4 className="font-bold text-lg flex items-center gap-2">
                            <span className="p-2 bg-blue-500 rounded-lg text-xs">FIX</span> Quarter breakdown
                        </h4>
                        <div className={`text-sm font-medium ${currentTotal !== feeData.totalFee ? 'text-red-400' : 'text-green-400'}`}>
                            {currentTotal !== feeData.totalFee ? '⚠️ Breakdown mismatch' : '✓ Perfectly balanced'}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {feeData.installments.map((amt, idx) => (
                            <div key={idx} className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Term {idx + 1}</p>
                                <div className="flex items-center mt-1">
                                    <span className="text-slate-500 mr-1 text-sm">₹</span>
                                    <input
                                        type="number"
                                        className="bg-transparent w-full font-mono font-bold outline-none text-blue-300"
                                        value={amt}
                                        onChange={(e) => handleInstallmentChange(idx, e.target.value)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Preview & Print Section */}
            <div className="flex flex-col items-center">
                <div className="w-full max-w-2xl bg-white border border-dashed border-slate-300 rounded-3xl p-8 mb-6" ref={printRef}>
                    <div className="flex justify-between items-start border-b pb-6 mb-6">
                        <div>
                            <h2 className="text-3xl font-black text-blue-600">EduAI Academy</h2>
                            <p className="text-slate-400 text-sm">Official Fee Certificate</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-slate-700">{feeData.academicYear}</p>
                            <p className="text-xs text-slate-400">Ref: SCH-{feeData.selectedClass.toUpperCase()}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between py-2">
                            <span className="text-slate-500">Target Standard:</span>
                            <span className="font-bold text-slate-800">{feeData.selectedClass}</span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl">
                            <div className="flex justify-between items-center mb-4">
                                <span className="font-bold text-slate-700">Annual Breakdown</span>
                                <span className="text-xl font-black text-slate-900">₹{feeData.totalFee.toLocaleString()}</span>
                            </div>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-left text-slate-400 border-b border-slate-200">
                                        <th className="pb-2 font-medium">Installment</th>
                                        <th className="pb-2 text-right font-medium">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {feeData.installments.map((amt, i) => (
                                        <tr key={i} className="border-b border-slate-100 last:border-0">
                                            <td className="py-3 text-slate-600 font-medium">Quarterly Payment {i + 1}</td>
                                            <td className="py-3 text-right font-bold text-slate-800">₹{amt.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-12 pt-6 border-t border-slate-100 flex justify-between items-end">
                        <div className="text-[10px] text-slate-400 max-w-[200px]">
                            * This is a computer-generated document for EduAI school management. Terms and conditions apply.
                        </div>
                        <div className="w-24 h-24 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-[10px] text-slate-300 font-bold uppercase">
                            Seal / Sign
                        </div>
                    </div>
                </div>

                <button
                    onClick={handlePrint}
                    className="flex items-center gap-3 bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-2xl active:scale-95"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                    Print Fee Structure
                </button>
            </div>
        </div>
    );
};

export default FeeStructures;