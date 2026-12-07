import { FileText, ShieldCheck, Briefcase, PlaneIcon, ArrowRight, Shield, HeartHandshake } from "lucide-react";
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

    const additionalRows = [
        {
            icon: Shield,
            title: "IRS Audit Defense & Debt Relief",
            description: "Enrolled Agent representation before the IRS, penalty abatement, and resolution planning.",
            to: "/services/$serviceId",
            param: "tax-preparation",
        },
        {
            icon: HeartHandshake,
            title: "Living Benefits & Retirement",
            description: "Tax-advantaged retirement vehicles and life policies designed to protect income during health events.",
            to: "/services/$serviceId",
            param: "comprehensive-insurance",
        },
    ];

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
                        <div className="bg-surface border border-border/70 rounded-2xl p-6">
                            <p className="text-3xl sm:text-4xl font-serif font-bold text-primary tabular-nums">{yearsInPractice}+</p>
                            <p className="text-xs text-muted-foreground mt-2">Years of experience</p>
                        </div>
                        <div className="bg-surface border border-border/70 rounded-2xl p-6">
                            <p className="text-3xl sm:text-4xl font-serif font-bold text-primary tabular-nums">10,000+</p>
                            <p className="text-xs text-muted-foreground mt-2">Clients &amp; families served</p>
                        </div>
                        <div className="bg-surface border border-border/70 rounded-2xl p-6">
                            <p className="text-3xl sm:text-4xl font-serif font-bold text-primary tabular-nums">2,000+</p>
                            <p className="text-xs text-muted-foreground mt-2">Five-star Google reviews</p>
                        </div>
                        <div className="bg-surface border border-border/70 rounded-2xl p-6">
                            <p className="text-3xl sm:text-4xl font-serif font-bold text-primary tabular-nums">100%</p>
                            <p className="text-xs text-muted-foreground mt-2">Accuracy &amp; audit support</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 02: What We Do */}
            <section id="services" className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-surface border border-border/70 rounded-3xl p-6 sm:p-10 lg:p-14">
                        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                            {/* Left Sticky Intro */}
                            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                                <p className="text-xs font-medium tracking-wide text-muted-foreground">
                                    02 · What we do
                                </p>
                                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-tight text-balance">
                                    Clarity in every part of your finances.
                                </h2>
                                <p className="text-muted-foreground text-base leading-relaxed">
                                    Choose focused support for your taxes, insurance, or business entity — or bring every financial decision under one connected team.
                                </p>
                                <div className="pt-2">
                                    <button
                                        type="button"
                                        onClick={() => onDiscussClick?.(true)}
                                        className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors whitespace-nowrap cursor-pointer"
                                    >
                                        Find the right support
                                    </button>
                                </div>
                                <p className="text-xs text-muted-foreground pt-4 border-t border-border/70 tabular-nums">
                                    01–06 · One connected advisory practice
                                </p>
                            </div>

                            {/* Right Interactive Service List */}
                            <div className="lg:col-span-7 space-y-3">
                                {SERVICES.map((service) => {
                                    const slug = service.title.toLowerCase().replaceAll(" ", "-");
                                    return (
                                        <Link
                                            key={service.id}
                                            to="/services/$serviceId"
                                            params={{ serviceId: slug }}
                                            className="group bg-background border border-border/70 hover:border-primary/40 rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
                                        >
                                            <div className="flex items-start gap-4 min-w-0">
                                                <div className="w-10 h-10 rounded-xl bg-surface border border-border/60 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                    <service.icon className="w-5 h-5" />
                                                </div>
                                                <div className="min-w-0">
                                                    <h3 className="font-serif text-lg font-bold text-primary">
                                                        {service.title}
                                                    </h3>
                                                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                                        {service.description}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="text-xs font-medium text-primary whitespace-nowrap shrink-0 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                                                Explore
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </span>
                                        </Link>
                                    );
                                })}

                                {additionalRows.map((row, idx) => (
                                    <Link
                                        key={idx}
                                        to="/services/$serviceId"
                                        params={{ serviceId: row.param }}
                                        className="group bg-background border border-border/70 hover:border-primary/40 rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
                                    >
                                        <div className="flex items-start gap-4 min-w-0">
                                            <div className="w-10 h-10 rounded-xl bg-surface border border-border/60 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                <row.icon className="w-5 h-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-serif text-lg font-bold text-primary">
                                                    {row.title}
                                                </h3>
                                                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                                    {row.description}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-medium text-primary whitespace-nowrap shrink-0 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                                            Explore
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}