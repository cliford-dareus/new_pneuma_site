import { useState } from "react";
import { FileText, ShieldCheck, Briefcase, PlaneIcon, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

// eslint-disable-next-line react-refresh/only-export-components
export const SERVICES = [
    {
        id: "Tax-Preparation",
        icon: FileText,
        category: "tax",
        title: "Tax Preparation",
        description: "Accurate, timely, and compliant tax filing for individuals and corporations. Maximize your returns with our expert strategies.",
        long_desc: "We offer a comprehensive range of services for individuals, businesses, and tax professionals. This includes tax preparation training provided through Doctor Tax School, professional consultation, audit defense, representation before the IRS, and year-round support.",
        services: [
            "Individual & Business",
            "IRS Audit Defense",
            "Debt Settlement"
        ],
        features: ['W-2 & 1099 Filing', 'Self-Employed Expertise', 'State & Federal Compliance', 'IRS Representation', 'Tax Debt Relief', 'Compliance Audits'],
        benefits: [
            'Significant reduction in effective tax rates',
            'Legal protection of personal and business assets',
            'Seamless integration with long-term planning'
        ],
        faq: [
            {
                q: "When is the best time to start tax planning?",
                a: "Ideally, planning happens throughout the year, and the best time to start is immediately after the previous filing season."
            },
            {
                q: "Do you handle multi-state or business filings?",
                a: "Yes, our Enrolled Agents specialize in both personal returns and corporate, partnership, and multi-state compliance."
            }
        ]
    },
    {
        id: "Comprehensive-Insurance",
        icon: ShieldCheck,
        category: "Insurance",
        title: "Comprehensive Insurance",
        description: "From life and health to property and retirement protection, we find tailored coverage policies to protect what matters most.",
        long_desc: "We believe in providing peace of mind to our clients, ensuring they have access to the best health and life insurance coverage tailored to their unique needs. Trust our licensed specialists to navigate policy options clearly.",
        services: [
            "Life with Living Benefits",
            "Obamacare Health",
            "Retirement Planning"
        ],
        features: ['Term & Whole Life', 'ACA Health Plans', 'Hospital & Living Benefits', 'Retirement Annuities'],
        benefits: [
            'Guaranteed financial security for your family',
            'Access to top-tier healthcare networks',
            'Protection against unexpected medical events'
        ],
        faq: [
            {
                q: "Is whole life better than term life?",
                a: "It depends on your wealth strategy. Whole life offers cash value accumulation, while term is more cost-effective for pure protection."
            }
        ]
    },
    {
        id: "Business-Consulting",
        icon: Briefcase,
        category: "Business",
        title: "Business Consulting",
        description: "Strategic financial planning, entity formation, payroll, and growth consulting to take your business forward.",
        long_desc: "We specialize in providing tailored services for small business owners. From accurately filing your business tax returns to incorporating your business with the State, we ensure compliance and maximize tax savings.",
        services: [
            "Incorporation",
            "Payroll Services",
            "Tax Planning"
        ],
        features: ['LLC & Corp Formation', 'Monthly Payroll', 'Quarterly Filings', 'Entity Structuring'],
        benefits: [
            'Proper legal and tax separation from day one',
            'Consistent compliance with state and federal deadlines',
            'Dedicated advisory as revenue and headcount grow'
        ],
        faq: [
            {
                q: "Should I form an LLC or an S-Corp?",
                a: "We analyze your revenue, profit margin, and compensation structure to recommend the entity type that minimizes self-employment tax."
            }
        ]
    },
    {
        id: "Immigration",
        icon: PlaneIcon,
        category: "Immigration",
        title: "Immigration",
        description: "Document translation, notary services, and immigration preparation assistance to help families and professionals navigate every step.",
        long_desc: "Our immigration preparation and translation service guides individuals and families through paperwork with precision and care, supporting work, study, and family reunification filings.",
        services: [
            "Document Translation",
            "Immigration Assistance"
        ],
        features: ['Immigration Assistance', 'Document Translation', 'Immigration Consultation', 'Document Notary'],
        benefits: [
            "Certified and culturally accurate translations",
            "Guided preparation for family-sponsored applications",
            "Bilingual support in one local office"
        ],
        faq: [
            {
                q: "What is the difference between a visa and permanent residence?",
                a: "A visa grants temporary entry for a specific purpose, while permanent residence authorizes long-term residence and work."
            }
        ]
    }
];

type ServicesProps = {
    onDiscussClick?: (state: boolean) => void;
};

export default function Services({ onDiscussClick }: ServicesProps) {
    const yearsInPractice = new Date().getFullYear() - 2005;
    const [activeIndex, setActiveIndex] = useState(0);

    const previewSheets = [
        {
            breadcrumb: "Tax Advisory",
            heading: "Individual & Corporate Filing",
            period: `${new Date().getFullYear()} Season`,
            columns: ["Scope", "Status", "Focus"],
            rows: [
                { item: "W-2 & 1099 Preparation", col1: "Personal", col2: "E-File Ready", col3: "Max Credits", accent: true },
                { item: "Self-Employed & Schedule C", col1: "Business", col2: "Reviewed", col3: "Deductions", accent: true },
                { item: "Corporate & S-Corp Returns", col1: "1120 / 1120-S", col2: "Compliant", col3: "Tax Planning", accent: false },
                { item: "IRS Audit Defense", col1: "Enrolled Agent", col2: "Represented", col3: "Resolution", accent: true },
                { item: "Tax Debt Relief", col1: "Federal / State", col2: "Active", col3: "Settlement", accent: false },
            ],
            calloutLabel: "Enrolled Agent Insight",
            calloutText: "Proactive deduction checks and multi-level review protect every return before filing.",
            promptQuestion: "Can you review last year's return?",
            footerSummary: "Individual · Corporate · IRS Representation",
            slug: "tax-preparation",
            ctaLabel: "Explore tax preparation",
        },
        {
            breadcrumb: "Coverage Matrix",
            heading: "Life, Health & Retirement",
            period: "Annual Review",
            columns: ["Line", "Benefit", "Priority"],
            rows: [
                { item: "Life with Living Benefits", col1: "Term / Whole", col2: "Income Shield", col3: "Core", accent: true },
                { item: "ACA / Obamacare Health", col1: "Marketplace", col2: "Network Match", col3: "Essential", accent: true },
                { item: "Hospital & Supplemental", col1: "Direct Cash", col2: "Gap Coverage", col3: "Optional", accent: false },
                { item: "Retirement Planning", col1: "Tax-Advantaged", col2: "Long-Term", col3: "Growth", accent: true },
                { item: "All Health Conditions", col1: "Carrier Compare", col2: "Tailored", col3: "Accessible", accent: false },
            ],
            calloutLabel: "Licensed Advisor Note",
            calloutText: "Policies compared across carriers to match your household budget and medical needs.",
            promptQuestion: "Which plan covers living benefits?",
            footerSummary: "Life · Health · Retirement Protection",
            slug: "comprehensive-insurance",
            ctaLabel: "Explore comprehensive insurance",
        },
        {
            breadcrumb: "Business Desk",
            heading: "Formation, Payroll & Growth",
            period: "Year-Round",
            columns: ["Entity", "Cadence", "Outcome"],
            rows: [
                { item: "LLC & Corp Incorporation", col1: "State Filing", col2: "One-Time", col3: "EIN & Bylaws", accent: true },
                { item: "Payroll Services", col1: "W-2 / 1099", col2: "Monthly", col3: "On-Time Runs", accent: true },
                { item: "Quarterly Tax Planning", col1: "Estimated", col2: "Quarterly", col3: "Zero Surprises", accent: true },
                { item: "Bookkeeping Review", col1: "Ledger", col2: "Ongoing", col3: "Audit Ready", accent: false },
                { item: "Entity Restructuring", col1: "S-Corp Eval", col2: "Annual", col3: "Tax Savings", accent: false },
            ],
            calloutLabel: "Advisory Snapshot",
            calloutText: "Clean entity structure and timely payroll keep your business compliant as you scale.",
            promptQuestion: "Should we elect S-Corp status?",
            footerSummary: "Incorporation · Payroll · Tax Strategy",
            slug: "business-consulting",
            ctaLabel: "Explore business consulting",
        },
        {
            breadcrumb: "Client Services",
            heading: "Immigration & Translation",
            period: "Bilingual Office",
            columns: ["Document", "Service", "Turnaround"],
            rows: [
                { item: "Certified Document Translation", col1: "Legal / Civil", col2: "Verified", col3: "Fast Track", accent: true },
                { item: "Family-Sponsored Filing Prep", col1: "USCIS Forms", col2: "Guided", col3: "Step-by-Step", accent: true },
                { item: "Work & Study Applications", col1: "Petitions", col2: "Reviewed", col3: "Organized", accent: false },
                { item: "Document Notarization", col1: "In-Office", col2: "Same Day", col3: "Certified", accent: true },
                { item: "Bilingual Case Support", col1: "EN / ES / HT", col2: "Direct", col3: "Dedicated", accent: false },
            ],
            calloutLabel: "Multilingual Care",
            calloutText: "Accurate, culturally aware document translation and guided immigration paperwork preparation.",
            promptQuestion: "Which documents need notarization?",
            footerSummary: "Translation · Notary · Filing Assistance",
            slug: "immigration",
            ctaLabel: "Explore immigration & translation",
        },
    ];

    const activeService = SERVICES[activeIndex] ?? SERVICES[0];
    const activePreview = previewSheets[activeIndex] ?? previewSheets[0];

    return (
        <>
            {/* Section 01: The Partner Behind Your Progress */}
            <section className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                        01 · The partner behind your progress
                    </p>
                    <div className="grid md:grid-cols-12 gap-6 md:gap-12 items-end mb-10">
                        <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-primary leading-tight text-balance">
                            Less stress on tax season. More room to grow.
                        </h2>
                        <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                            Your finances deserve more than a once-a-year filing. We turn tax preparation, insurance coverage, and business compliance into clear direction — and stay close as your priorities evolve.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        {[
                            { value: `${yearsInPractice}+`, label: "Years of experience in tax & insurance" },
                            { value: "10k+", label: "Clients & families served since 2005" },
                            { value: "2k+", label: "Five-star Google client reviews" },
                            { value: "100%", label: "Accuracy & audit defense support" },
                        ].map((stat) => (
                            <div
                                key={stat.label}
                                className="bg-surface rounded-2xl p-6 sm:p-8 min-h-[210px] sm:min-h-[250px] flex flex-col justify-between"
                            >
                                <p className="text-4xl sm:text-5xl xl:text-6xl font-sans font-bold tracking-tight text-primary tabular-nums leading-none">
                                    {stat.value}
                                </p>
                                <p className="text-sm font-medium text-foreground/85 leading-snug max-w-[20ch]">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 02: What We Do (Runway-inspired split selector + live sheet preview) */}
            <section id="services" className="py-16 md:py-24 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Left Column: Headline + Interactive Service Selector */}
                        <div className="lg:col-span-5">
                            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                                02 · What we do
                            </p>
                            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary leading-[1.08] tracking-tight text-balance mb-4">
                                Turn complexity into clarity
                            </h2>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-10">
                                <span>One connected team for tax, insurance &amp; business</span>
                                <button
                                    type="button"
                                    onClick={() => onDiscussClick?.(true)}
                                    aria-label="Request a consultation"
                                    className="w-7 h-7 rounded-md border border-border bg-surface hover:border-primary/40 flex items-center justify-center text-primary transition-colors shrink-0 cursor-pointer"
                                >
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="divide-y divide-border/80 border-t border-b border-border/80">
                                {SERVICES.map((service, idx) => {
                                    const isActive = idx === activeIndex;
                                    const preview = previewSheets[idx];
                                    return (
                                        <div
                                            key={service.id}
                                            onClick={() => setActiveIndex(idx)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" || e.key === " ") {
                                                    e.preventDefault();
                                                    setActiveIndex(idx);
                                                }
                                            }}
                                            className={`py-6 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                                                isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                                            }`}
                                        >
                                            <service.icon
                                                className={`w-5 h-5 mb-3 ${
                                                    isActive ? "text-primary" : "text-muted-foreground"
                                                }`}
                                            />
                                            <h3 className="font-sans text-base font-semibold text-primary">
                                                {service.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                                                {service.description}
                                            </p>
                                            {isActive && preview && (
                                                <div className="mt-4 flex items-center gap-5">
                                                    <Link
                                                        to="/services/$serviceId"
                                                        params={{ serviceId: preview.slug }}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors"
                                                    >
                                                        {preview.ctaLabel}
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            onDiscussClick?.(true);
                                                        }}
                                                        className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                                                    >
                                                        Book a call
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Column: Framed Interactive Worksheet / Advisory Preview */}
                        <div className="lg:col-span-7 lg:sticky lg:top-24">
                            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#00395c] via-[#074d6e] to-[#0f6b56] p-5 sm:p-8 lg:p-10 shadow-sm">
                                {/* Crisp White Worksheet Surface */}
                                <div className="bg-background rounded-xl shadow-2xl border border-black/5 overflow-hidden">
                                    {/* Worksheet Breadcrumb Bar */}
                                    <div className="px-5 py-3.5 border-b border-border/70 flex items-center justify-between text-xs text-muted-foreground">
                                        <div className="flex items-center gap-2 truncate">
                                            <span>Services</span>
                                            <span aria-hidden="true">&gt;</span>
                                            <span className="font-medium text-primary">{activePreview.breadcrumb}</span>
                                        </div>
                                        <span className="tabular-nums text-[11px] font-medium text-muted-foreground">
                                            {activePreview.period}
                                        </span>
                                    </div>

                                    {/* Worksheet Body */}
                                    <div className="p-5 sm:p-6 relative">
                                        <div className="flex items-center justify-between mb-4">
                                            <h4 className="font-sans text-lg font-bold text-primary">
                                                {activePreview.heading}
                                            </h4>
                                            <span className="text-xs font-medium text-accent tabular-nums">
                                                {activeService.services.length} core pillars
                                            </span>
                                        </div>

                                        {/* Table Header */}
                                        <div className="grid grid-cols-12 gap-2 py-2 border-y border-border/80 text-[11px] font-medium text-muted-foreground">
                                            <div className="col-span-5">Deliverable</div>
                                            <div className="col-span-3 text-right">{activePreview.columns[0]}</div>
                                            <div className="col-span-2 text-right hidden sm:block">{activePreview.columns[1]}</div>
                                            <div className="col-span-4 sm:col-span-2 text-right">{activePreview.columns[2]}</div>
                                        </div>

                                        {/* Table Rows */}
                                        <div className="divide-y divide-border/50 text-xs">
                                            {activePreview.rows.map((row) => (
                                                <div key={row.item} className="grid grid-cols-12 gap-2 py-3 items-center">
                                                    <div className="col-span-5 font-medium text-primary truncate">
                                                        {row.item}
                                                    </div>
                                                    <div className="col-span-3 text-right text-muted-foreground tabular-nums truncate">
                                                        {row.col1}
                                                    </div>
                                                    <div className="col-span-2 text-right text-muted-foreground hidden sm:block truncate">
                                                        {row.col2}
                                                    </div>
                                                    <div
                                                        className={`col-span-4 sm:col-span-2 text-right font-medium tabular-nums truncate ${
                                                            row.accent ? "text-accent" : "text-primary"
                                                        }`}
                                                    >
                                                        {row.col3}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Floating Advisor Callout Card (matching Runway popover aesthetic) */}
                                        <div className="mt-5 sm:ml-auto sm:max-w-sm bg-background border border-border rounded-xl p-4 shadow-lg space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[11px] font-semibold text-primary">
                                                    {activePreview.calloutLabel}
                                                </span>
                                                <span className="text-[11px] text-accent font-medium">
                                                    Pneuma &amp; DoctorTax
                                                </span>
                                            </div>
                                            <p className="text-xs text-foreground/85 leading-relaxed">
                                                {activePreview.calloutText}
                                            </p>
                                            <div className="bg-surface rounded-lg px-3 py-2 text-xs text-primary font-medium">
                                                &ldquo;{activePreview.promptQuestion}&rdquo;
                                            </div>
                                            <div className="flex items-center justify-between pt-1 border-t border-border/60">
                                                <span className="text-[11px] text-muted-foreground">
                                                    {activePreview.footerSummary}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => onDiscussClick?.(true)}
                                                    className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors cursor-pointer shrink-0"
                                                    aria-label="Schedule consultation for this service"
                                                >
                                                    <ArrowRight className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}