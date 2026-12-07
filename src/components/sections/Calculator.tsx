import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

type CalculatorProps = {
    onDiscussNumbers?: (state: boolean) => void;
};

const Calculator: React.FC<CalculatorProps> = ({ onDiscussNumbers }) => {
    const [income, setIncome] = useState(85000);
    const [deductions, setDeductions] = useState(14600);
    const [status, setStatus] = useState<"single" | "married">("single");

    const taxableIncome = Math.max(0, income - deductions);
    const effectiveRate = status === "single" ? 0.22 : 0.18;
    const estimatedTax = Math.round(taxableIncome * effectiveRate);
    const estimatedTakeHome = Math.max(0, income - estimatedTax);
    const suggestedCoverage = income * 10;

    // 7-bar illustrative quarterly/projection bars driven by real calculator inputs
    const chartMonths = [
        { label: "Gross", value: income, pct: 100, highlight: false },
        { label: "Deduct", value: deductions, pct: Math.min(100, Math.max(12, Math.round((deductions / income) * 100))), highlight: false },
        { label: "Taxable", value: taxableIncome, pct: Math.min(100, Math.max(15, Math.round((taxableIncome / income) * 100))), highlight: false },
        { label: "Net Pay", value: estimatedTakeHome, pct: Math.min(100, Math.max(20, Math.round((estimatedTakeHome / income) * 100))), highlight: true },
        { label: "Est. Tax", value: estimatedTax, pct: Math.min(100, Math.max(10, Math.round((estimatedTax / income) * 100))), highlight: false },
        { label: "Shield", value: Math.round(suggestedCoverage / 12), pct: 76, highlight: true },
    ];

    const processSteps = [
        {
            num: "01",
            title: "Start with a consultation",
            description: "We review your prior returns, current insurance coverage, and income goals to spot missed savings.",
            footer: "Discovery",
        },
        {
            num: "02",
            title: "Agree a clear plan",
            description: "Transparent scope, accurate filings, and tailored life, health, or business coverage with zero guesswork.",
            footer: "Strategy",
        },
        {
            num: "03",
            title: "Move forward protected",
            description: "Ongoing tax planning, full IRS representation, and annual policy checkups as your life or business grows.",
            footer: "Ongoing support",
        },
    ];

    return (
        <section id="approach" className="py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-primary text-primary-foreground rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-10 lg:p-16">
                    {/* Section 04: Clarity in Practice + Interactive Estimator Card */}
                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Left Editorial Copy */}
                        <div className="lg:col-span-5 space-y-6">
                            <p className="text-xs font-medium tracking-wide text-secondary">
                                04 · Clarity in practice
                            </p>
                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight text-balance">
                                From tax detail to real financial direction.
                            </h2>
                            <p className="text-primary-foreground/80 text-base leading-relaxed">
                                Bring your tax estimate and protection needs into focus before you file, then partner with an advisor to optimize every dollar.
                            </p>

                            <div className="space-y-4 pt-2 border-t border-white/15">
                                <div>
                                    <h3 className="text-sm font-semibold text-white">One connected view.</h3>
                                    <p className="text-sm text-primary-foreground/75 mt-0.5">
                                        Taxable income, deductions, and life coverage calculated together.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-white">A considered next step.</h3>
                                    <p className="text-sm text-primary-foreground/75 mt-0.5">
                                        Practical planning figures you can bring straight into your strategy session.
                                    </p>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="button"
                                    onClick={() => onDiscussNumbers?.(true)}
                                    className="px-6 py-3 bg-white text-primary text-sm font-semibold rounded-full hover:bg-secondary hover:text-primary transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                                >
                                    Let&apos;s talk about your numbers
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Right Interactive Snapshot Card */}
                        <div className="lg:col-span-7">
                            <div className="bg-background text-foreground rounded-2xl p-6 sm:p-8 shadow-xl border border-white/10">
                                {/* Card Top Header */}
                                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border/70">
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground">
                                            Pneuma &amp; DoctorTax · Tax &amp; Protection Estimator
                                        </p>
                                        <p className="text-xs text-muted-foreground/80 mt-0.5">
                                            Interactive planning snapshot
                                        </p>
                                    </div>
                                    <div className="inline-flex items-center p-1 bg-surface rounded-lg border border-border/70">
                                        <button
                                            type="button"
                                            onClick={() => setStatus("single")}
                                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                                                status === "single"
                                                    ? "bg-primary text-primary-foreground"
                                                    : "text-muted-foreground hover:text-primary"
                                            }`}
                                        >
                                            Single
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setStatus("married")}
                                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                                                status === "married"
                                                    ? "bg-primary text-primary-foreground"
                                                    : "text-muted-foreground hover:text-primary"
                                            }`}
                                        >
                                            Married Jointly
                                        </button>
                                    </div>
                                </div>

                                {/* Primary Metrics Row */}
                                <div className="pt-6 pb-6">
                                    <p className="text-xs text-muted-foreground">Estimated annual tax liability</p>
                                    <p className="text-4xl sm:text-5xl font-serif font-bold text-primary tabular-nums mt-1">
                                        ${estimatedTax.toLocaleString()}
                                    </p>

                                    <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-border/60">
                                        <div>
                                            <p className="text-lg sm:text-xl font-bold text-primary tabular-nums">
                                                ${estimatedTakeHome.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-muted-foreground">Estimated net income</p>
                                        </div>
                                        <div>
                                            <p className="text-lg sm:text-xl font-bold text-primary tabular-nums">
                                                {Math.round(effectiveRate * 100)}%
                                            </p>
                                            <p className="text-xs text-muted-foreground">Planning rate</p>
                                        </div>
                                        <div>
                                            <p className="text-lg sm:text-xl font-bold text-accent tabular-nums">
                                                ${suggestedCoverage.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-muted-foreground">Suggested coverage</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Dynamic Bar Chart */}
                                <div className="bg-surface rounded-xl p-4 sm:p-5 border border-border/60 mb-6">
                                    <div className="grid grid-cols-6 gap-3 items-end h-28">
                                        {chartMonths.map((bar) => (
                                            <div key={bar.label} className="flex flex-col items-center justify-end h-full gap-2">
                                                <div className="w-full flex items-end justify-center h-20">
                                                    <div
                                                        style={{ height: `${bar.pct}%` }}
                                                        className={`w-full max-w-[36px] rounded-t-md transition-all duration-200 ${
                                                            bar.highlight ? "bg-accent" : "bg-primary/20"
                                                        }`}
                                                    />
                                                </div>
                                                <span className="text-[11px] font-medium text-muted-foreground whitespace-nowrap">
                                                    {bar.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Sliders */}
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <div className="flex items-center justify-between text-xs mb-2">
                                            <label htmlFor="calc-income" className="font-medium text-muted-foreground">
                                                Annual gross income
                                            </label>
                                            <span className="font-bold text-primary tabular-nums">
                                                ${income.toLocaleString()}
                                            </span>
                                        </div>
                                        <input
                                            id="calc-income"
                                            type="range"
                                            min={25000}
                                            max={450000}
                                            step={5000}
                                            value={income}
                                            onChange={(e) => setIncome(Number(e.target.value))}
                                            className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-center justify-between text-xs mb-2">
                                            <label htmlFor="calc-deductions" className="font-medium text-muted-foreground">
                                                Estimated deductions
                                            </label>
                                            <span className="font-bold text-primary tabular-nums">
                                                ${deductions.toLocaleString()}
                                            </span>
                                        </div>
                                        <input
                                            id="calc-deductions"
                                            type="range"
                                            min={0}
                                            max={60000}
                                            step={1000}
                                            value={deductions}
                                            onChange={(e) => setDeductions(Number(e.target.value))}
                                            className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 05: How We Work */}
                    <div className="mt-16 pt-14 border-t border-white/15">
                        <p className="text-xs font-medium tracking-wide text-secondary mb-4">
                            05 · How we work
                        </p>
                        <div className="grid md:grid-cols-12 gap-6 items-end mb-10">
                            <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-white leading-tight text-balance">
                                From first hello to forward momentum.
                            </h2>
                            <p className="md:col-span-6 text-primary-foreground/75 text-base leading-relaxed">
                                A clear, reliable process that turns annual tax preparation and insurance decisions into lasting peace of mind.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-5">
                            {processSteps.map((step) => (
                                <div
                                    key={step.num}
                                    className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[220px]"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-6">
                                            <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-xs font-semibold text-secondary tabular-nums">
                                                {step.num}
                                            </span>
                                            <span className="font-serif text-2xl font-bold text-white/30 tabular-nums">
                                                {step.num}
                                            </span>
                                        </div>
                                        <h3 className="font-serif text-xl font-bold text-white mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm text-primary-foreground/75 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                    <p className="text-xs font-medium text-secondary mt-6 pt-4 border-t border-white/10">
                                        {step.footer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Calculator;