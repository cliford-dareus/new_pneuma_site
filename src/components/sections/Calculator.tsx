import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator as CalcIcon, TrendingUp, ShieldCheck, FileText } from 'lucide-react';

const Calculator: React.FC = () => {
    const [income, setIncome] = useState(75000);
    const [deductions, setDeductions] = useState(12000);
    const [status, setStatus] = useState<'single' | 'married'>('single');

    const estimatedTax = Math.max(0, (income - deductions) * (status === 'single' ? 0.22 : 0.18));
    const suggestedCoverage = income * 10;

    return (
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden grid lg:grid-cols-2 border border-slate-100">
            <div className="p-8 md:p-12 bg-slate-50">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-indigo-100 text-accent rounded-lg">
                        <CalcIcon className="w-5 h-5" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Estimate Your Profile</h3>
                </div>

                <div className="space-y-10">
                    <div>
                        <div className="flex justify-between mb-4">
                            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Annual Gross Income</label>
                            <span className="text-indigo-600 font-bold text-lg">${income.toLocaleString()}</span>
                        </div>
                        <input
                            type="range" min="20000" max="500000" step="5000"
                            value={income}
                            onChange={(e) => setIncome(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between mb-4">
                            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Estimated Deductions</label>
                            <span className="text-indigo-600 font-bold text-lg">${deductions.toLocaleString()}</span>
                        </div>
                        <input
                            type="range" min="0" max="50000" step="1000"
                            value={deductions}
                            onChange={(e) => setDeductions(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-wider block mb-4">Filing Status</label>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setStatus('single')}
                                className={`flex-1 py-4 rounded-2xl border-2 transition-all font-bold ${status === 'single' ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-lg shadow-indigo-600/10' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}
                            >
                                Single
                            </button>
                            <button
                                onClick={() => setStatus('married')}
                                className={`flex-1 py-4 rounded-2xl border-2 transition-all font-bold ${status === 'married' ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-lg shadow-indigo-600/10' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}
                            >
                                Married Jointly
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 md:p-12 bg-indigo-600 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-8">Estimated Breakdown</h3>

                    <div className="space-y-6">
                        <motion.div
                            key={`tax-${estimatedTax}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <TrendingUp className="w-4 h-4 text-indigo-200" />
                                <p className="text-indigo-100 text-sm font-bold uppercase tracking-widest">Tax Liability</p>
                            </div>
                            <p className="text-5xl font-bold">${estimatedTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                            <p className="text-xs text-indigo-200 mt-3 font-medium italic opacity-80">*Approximate effective rate: {status === 'single' ? '22%' : '18%'}</p>
                        </motion.div>

                        <motion.div
                            key={`coverage-${suggestedCoverage}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <ShieldCheck className="w-4 h-4 text-indigo-200" />
                                <p className="text-indigo-100 text-sm font-bold uppercase tracking-widest">Suggested Coverage</p>
                            </div>
                            <p className="text-5xl font-bold">${suggestedCoverage.toLocaleString()}</p>
                            <p className="text-xs text-indigo-200 mt-3 font-medium italic opacity-80">*Recommended 10x of annual income</p>
                        </motion.div>

                        <div className="pt-4">
                            <p className="text-sm text-indigo-100 leading-relaxed italic mb-8 opacity-90">
                                "These numbers are estimates for planning purposes only. Let's schedule a session to refine your actual strategy."
                            </p>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 bg-white text-indigo-600 font-bold rounded-xl shadow-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                            >
                                <FileText className="w-5 h-5" />
                                Get Full Strategy PDF
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Calculator;