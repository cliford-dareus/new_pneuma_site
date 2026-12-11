import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarCheck, Check, FileText, MapPin, ShieldCheck, Briefcase, Building2 } from "lucide-react";
import lobbyPhoto from "@assets/images/img.png";
import meetingPhoto from "@assets/images/img_2.png";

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

    const chartMonths = [
        { label: "Gross", value: income, pct: 100, highlight: false },
        { label: "Deduct", value: deductions, pct: Math.min(100, Math.max(12, Math.round((deductions / income) * 100))), highlight: false },
        { label: "Taxable", value: taxableIncome, pct: Math.min(100, Math.max(15, Math.round((taxableIncome / income) * 100))), highlight: false },
        { label: "Net Pay", value: estimatedTakeHome, pct: Math.min(100, Math.max(20, Math.round((estimatedTakeHome / income) * 100))), highlight: true },
        { label: "Est. Tax", value: estimatedTax, pct: Math.min(100, Math.max(10, Math.round((estimatedTax / income) * 100))), highlight: false },
        { label: "Shield", value: Math.round(suggestedCoverage / 12), pct: 76, highlight: true },
    ];

    return (
        <section id="approach" className="py-16 md:py-24 bg-background border-t border-border/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section 04: Clarity in Practice + Framed Interactive Estimator */}
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    {/* Left Editorial Copy */}
                    <div className="lg:col-span-5 space-y-6">
                        <p className="text-xs font-medium tracking-wide text-muted-foreground">
                            04 · Clarity in practice
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                            From tax detail to real financial direction.
                        </h2>
                        <p className="text-muted-foreground text-base leading-relaxed">
                            Bring your tax estimate and protection needs into focus before you file, then partner with an advisor to optimize every dollar.
                        </p>

                        <div className="divide-y divide-border/80 border-t border-b border-border/80">
                            <div className="py-4">
                                <h3 className="text-sm font-semibold text-primary">One connected view.</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Taxable income, deductions, and life coverage calculated together.
                                </p>
                            </div>
                            <div className="py-4">
                                <h3 className="text-sm font-semibold text-primary">A considered next step.</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Practical planning figures you can bring straight into your strategy session.
                                </p>
                            </div>
                        </div>

                        <div className="pt-2 flex flex-wrap items-center gap-5">
                            <button
                                type="button"
                                onClick={() => onDiscussNumbers?.(true)}
                                className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                            >
                                Let&apos;s talk about your numbers
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => onDiscussNumbers?.(true)}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
                            >
                                Book strategy review
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Right Framed Interactive Snapshot Card */}
                    <div className="lg:col-span-7">
                        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#00395c] via-[#074d6e] to-[#0f6b56] p-5 sm:p-8 lg:p-10 shadow-sm">
                            {/* Ambient Brand Glow + Halftone Matrix Texture */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                            >
                                <div className="absolute -bottom-32 -right-12 w-[560px] h-[280px] rounded-full bg-accent/35 blur-3xl" />
                                <div className="absolute -bottom-24 right-20 w-[360px] h-[180px] rounded-full bg-secondary/25 blur-3xl" />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-transparent" />
                                <svg className="absolute inset-0 w-full h-full opacity-55">
                                    <defs>
                                        <pattern
                                            id="pneumaHalftoneCalculator"
                                            width="5"
                                            height="5"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#pneumaHalftoneCalculator)" />
                                </svg>
                            </div>

                            <div className="bg-background text-foreground rounded-xl p-6 sm:p-8 shadow-2xl border border-black/5 relative z-10">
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
                                    <p className="text-4xl sm:text-5xl font-sans font-bold text-primary tabular-nums mt-1">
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
                </div>

                {/* Section 05: How We Work (4-Card Visual Step Grid) */}
                <div className="mt-20 pt-16 border-t border-border/70">
                        <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                            05 · How we work
                        </p>
                        <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
                            <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                                From first hello to forward momentum.
                            </h2>
                            <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                                A clear, reliable process that turns annual tax preparation and insurance decisions into lasting peace of mind.
                            </p>
                        </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {/* Step 1: Consultation Confirmed Photo + Frosted Toast */}
                        <div className="group">
                            <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/70 bg-muted">
                                <img
                                    src={lobbyPhoto}
                                    alt="Pneuma & DoctorTax office lobby"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-black/25" />
                                <span className="absolute top-3.5 left-3.5 w-7 h-7 rounded-md bg-black/45 backdrop-blur-sm text-white text-xs font-semibold flex items-center justify-center tabular-nums">
                                    1
                                </span>
                                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 bg-[#002840]/80 backdrop-blur-md border border-white/20 rounded-xl p-3.5 text-white shadow-xl">
                                    <div className="flex items-start justify-between gap-2.5">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                                                <MapPin className="w-4 h-4 text-secondary" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold leading-snug truncate">
                                                    Consultation confirmed
                                                </p>
                                                <p className="text-[11px] text-white/75 truncate mt-0.5">
                                                    Fri, 10:00 AM · North Miami Beach
                                                </p>
                                            </div>
                                        </div>
                                        <span className="w-5 h-5 rounded-full bg-secondary/25 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                                            <Check className="w-3 h-3" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <h3 className="font-sans text-base sm:text-lg font-semibold text-primary mt-4">
                                Book your review
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                                One simple consultation to review prior returns, coverage, and business goals.
                            </p>
                        </div>

                        {/* Step 2: Light Surface + Crisp Portal Snapshot Card */}
                        <div className="group">
                            <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/70 bg-surface pt-10 px-5 flex items-end justify-center">
                                <span className="absolute top-3.5 left-3.5 w-7 h-7 rounded-md bg-primary/15 text-primary text-xs font-semibold flex items-center justify-center tabular-nums">
                                    2
                                </span>
                                <div className="w-full h-full bg-background rounded-t-2xl border border-b-0 border-border/80 shadow-lg p-4 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-2">
                                            <span className="font-semibold text-primary">Pneuma Portal</span>
                                            <span className="tabular-nums">2026 Review</span>
                                        </div>
                                        <p className="text-sm font-bold text-primary">Your Return &amp; Coverage</p>
                                        <p className="text-[11px] text-muted-foreground mb-3">4 key areas audited</p>
                                        <div className="space-y-2 text-[11px]">
                                            {[
                                                { code: "A", label: "Tax Deductions", note: "Optimized", good: true },
                                                { code: "A", label: "Entity Structure", note: "Compliant", good: true },
                                                { code: "B", label: "Life & Health", note: "Review", good: false },
                                                { code: "A", label: "IRS Standing", note: "Clear", good: true },
                                            ].map((row) => (
                                                <div key={row.label} className="flex items-center justify-between py-1 border-b border-border/50 last:border-0">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center ${row.good ? "bg-secondary/40 text-primary" : "bg-muted text-muted-foreground"}`}>
                                                            {row.code}
                                                        </span>
                                                        <span className="font-medium text-primary">{row.label}</span>
                                                    </div>
                                                    <span className="text-[10px] text-muted-foreground">{row.note}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-bold text-primary tabular-nums">$4,280</p>
                                            <p className="text-[9px] text-muted-foreground">Est. tax savings</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-accent tabular-nums">100%</p>
                                            <p className="text-[9px] text-muted-foreground">Audit ready</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <h3 className="font-sans text-base sm:text-lg font-semibold text-primary mt-4">
                                Findings explained
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                                Get a plain-English picture of your tax standing and policy gaps in one place.
                            </p>
                        </div>

                        {/* Step 3: Meeting Photo + Dark Glass Action List */}
                        <div className="group">
                            <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/70 bg-muted">
                                <img
                                    src={meetingPhoto}
                                    alt="Advisors preparing client tax strategy"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-[#002238]/45" />
                                <span className="absolute top-3.5 left-3.5 w-7 h-7 rounded-md bg-black/45 backdrop-blur-sm text-white text-xs font-semibold flex items-center justify-center tabular-nums">
                                    3
                                </span>
                                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 bg-[#002840]/85 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-white shadow-xl space-y-2.5">
                                    <p className="text-[11px] font-semibold text-secondary pb-1.5 border-b border-white/10">
                                        Priority strategy plan
                                    </p>
                                    {[
                                        { icon: FileText, title: "Capture missed credits", sub: "Lowers effective tax rate" },
                                        { icon: Building2, title: "Align S-Corp payroll", sub: "Reduces self-employment tax" },
                                        { icon: ShieldCheck, title: "Lock living benefits", sub: "Protects household income" },
                                    ].map((item) => (
                                        <div key={item.title} className="flex items-center gap-2.5">
                                            <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center shrink-0">
                                                <item.icon className="w-3.5 h-3.5 text-secondary" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[11px] font-medium leading-tight truncate">{item.title}</p>
                                                <p className="text-[10px] text-white/65 truncate">{item.sub}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <h3 className="font-sans text-base sm:text-lg font-semibold text-primary mt-4">
                                Build your plan
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                                Enrolled Agents and licensed specialists tailor filings and coverage around your goals.
                            </p>
                        </div>

                        {/* Step 4: Navy-to-Emerald Atmospheric Card + Service Hub */}
                        <div className="group">
                            <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/70 bg-gradient-to-br from-[#00395c] via-[#074d6e] to-[#0f6b56] pt-10 px-5 flex items-end justify-center">
                                <span className="absolute top-3.5 left-3.5 w-7 h-7 rounded-md bg-black/30 backdrop-blur-sm text-white text-xs font-semibold flex items-center justify-center tabular-nums">
                                    4
                                </span>
                                <div className="w-full h-full bg-background rounded-t-2xl shadow-xl p-4 flex flex-col justify-between">
                                    <div>
                                        <p className="text-xs font-serif font-bold text-primary mb-3">
                                            Pneuma &amp; DoctorTax
                                        </p>
                                        <p className="text-[10px] font-medium text-muted-foreground mb-2">
                                            Year-round support
                                        </p>
                                        <div className="grid grid-cols-2 gap-2">
                                            {[
                                                { icon: FileText, label: "Tax Filing" },
                                                { icon: ShieldCheck, label: "Audit Defense" },
                                                { icon: CalendarCheck, label: "Life & Health" },
                                                { icon: Briefcase, label: "Payroll & LLC" },
                                            ].map((tile) => (
                                                <div
                                                    key={tile.label}
                                                    className="bg-surface border border-border/60 rounded-lg p-2.5 flex flex-col items-start gap-1.5"
                                                >
                                                    <tile.icon className="w-4 h-4 text-primary" />
                                                    <span className="text-[10px] font-medium text-primary leading-tight">
                                                        {tile.label}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => onDiscussNumbers?.(true)}
                                        className="w-full py-2 bg-primary text-primary-foreground text-[11px] font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                                    >
                                        Start your plan
                                    </button>
                                </div>
                            </div>
                            <h3 className="font-sans text-base sm:text-lg font-semibold text-primary mt-4">
                                Stay protected all year
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                                Access audit defense, policy updates, and quarterly advisory whenever you need it.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Calculator;