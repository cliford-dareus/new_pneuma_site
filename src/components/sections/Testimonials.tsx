import { useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import clientStoryPhoto from "@assets/images/client_story_owner_1796677992236.jpg";
import advisorTaxPhoto from "@assets/images/advisor_tax_director_1796677992009.jpg";
import advisorInsurancePhoto from "@assets/images/advisor_insurance_lead_1796677992472.jpg";
import advisorServicesPhoto from "@assets/images/advisor_client_services_1796677992581.jpg";
import conferencePhoto from "@assets/images/img_2.png";
import officeLobbyPhoto from "@assets/images/img.png";

type TestimonialsProps = {
    onBookClick?: (state: boolean) => void;
};

const clientStories = [
    {
        quote: "Pneuma Financials transformed how I manage my business taxes. Their proactive approach saved me thousands this year alone.",
        author: "Sarah Jenkins",
        role: "CEO, TechStart Inc.",
        label: "TechStart Inc. · Client Story",
    },
    {
        quote: "Finding the right insurance felt impossible until I spoke with the team at Pneuma. They explained everything clearly and got me better coverage for less.",
        author: "Michael Ross",
        role: "Homeowner & Policyholder",
        label: "Family Protection · Client Story",
    },
    {
        quote: "Professional, reliable, and incredibly knowledgeable. I've trusted them with both my personal and business finances for over a decade.",
        author: "David Chen",
        role: "Restaurant Owner",
        label: "Hospitality Group · Client Story",
    },
];

export default function Testimonials({ onBookClick }: TestimonialsProps) {
    const [activeStory, setActiveStory] = useState(0);
    const currentStory = clientStories[activeStory];

    const prevStory = () =>
        setActiveStory((prev) => (prev - 1 + clientStories.length) % clientStories.length);
    const nextStory = () =>
        setActiveStory((prev) => (prev + 1) % clientStories.length);

    const advisors = [
        {
            name: "Elena Navarro, EA",
            role: "Managing Tax Partner",
            image: advisorTaxPhoto,
        },
        {
            name: "Marcus Lin, CLU",
            role: "Insurance & Living Benefits Lead",
            image: advisorInsurancePhoto,
        },
        {
            name: "Camila Reyes",
            role: "Business & Immigration Advisory",
            image: advisorServicesPhoto,
        },
    ];

    return (
        <>
            {/* Section 06: Support That Fits */}
            <section className="py-16 md:py-24 bg-background border-t border-border/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                        06 · Support that fits
                    </p>
                    <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
                        <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                            Big ambitions. The right protection.
                        </h2>
                        <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                            Choose the tax, insurance, or business support you need today, with room to grow as your household or company expands.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 items-stretch">
                        {/* Card 1 */}
                        <div className="bg-surface border border-border/70 rounded-2xl p-7 sm:p-8 min-h-[400px] flex flex-col justify-between">
                            <div>
                                <div className="pb-6 border-b border-border/70">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Tax Preparation
                                    </p>
                                    <div className="mt-2 flex items-baseline gap-1.5">
                                        <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-primary">
                                            Tailored
                                        </h3>
                                        <span className="text-sm font-normal text-muted-foreground">
                                            /filing
                                        </span>
                                    </div>
                                </div>

                                <p className="mt-6 mb-3.5 text-xs font-medium text-muted-foreground">
                                    Includes
                                </p>
                                <ul className="space-y-2.5 text-sm text-foreground">
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>W-2 &amp; 1099 preparation</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Self-employed deduction review</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>IRS audit defense support</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Year-round advisor access</span>
                                    </li>
                                </ul>
                            </div>
                            <button
                                type="button"
                                onClick={() => onBookClick?.(true)}
                                className="mt-10 w-fit px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                            >
                                Discuss tax filing
                            </button>
                        </div>

                        {/* Card 2: Featured Bottom Mesh Glow */}
                        <div className="relative overflow-hidden bg-surface border border-border/70 rounded-2xl p-7 sm:p-8 min-h-[400px] flex flex-col justify-between">
                            {/* Brand-tinted atmospheric bottom glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-56"
                            >
                                <div className="absolute inset-0 bg-gradient-to-t from-secondary/55 via-accent/15 to-transparent" />
                                <div className="absolute -bottom-10 -left-10 w-56 h-40 rounded-full bg-primary/15 blur-2xl" />
                                <div className="absolute -bottom-8 left-1/3 w-52 h-36 rounded-full bg-accent/30 blur-2xl" />
                                <div className="absolute -bottom-10 -right-8 w-56 h-40 rounded-full bg-secondary/75 blur-2xl" />
                                <svg
                                    viewBox="0 0 400 180"
                                    preserveAspectRatio="none"
                                    className="absolute inset-x-0 bottom-0 w-full h-40 opacity-35 mix-blend-multiply"
                                >
                                    <defs>
                                        <linearGradient id="pneumaFade" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                                            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.65" />
                                            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                                        </linearGradient>
                                        <mask id="pneumaMask">
                                            <rect width="400" height="180" fill="url(#pneumaFade)" />
                                        </mask>
                                    </defs>
                                    <g mask="url(#pneumaMask)">
                                        <polygon points="0,180 0,95 95,140" fill="#00395c" fillOpacity="0.22" />
                                        <polygon points="0,180 95,140 165,180" fill="#16bd4c" fillOpacity="0.32" />
                                        <polygon points="95,140 185,105 165,180" fill="#8ff6ae" fillOpacity="0.55" />
                                        <polygon points="185,105 275,145 165,180" fill="#16bd4c" fillOpacity="0.26" />
                                        <polygon points="275,145 165,180 315,180" fill="#00395c" fillOpacity="0.16" />
                                        <polygon points="185,105 320,85 275,145" fill="#8ff6ae" fillOpacity="0.45" />
                                        <polygon points="320,85 400,120 275,145" fill="#16bd4c" fillOpacity="0.30" />
                                        <polygon points="275,145 400,120 400,180 315,180" fill="#8ff6ae" fillOpacity="0.55" />
                                    </g>
                                </svg>
                            </div>

                            <div className="relative z-10">
                                <div className="pb-6 border-b border-border/70">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Complete Tax &amp; Shield
                                    </p>
                                    <div className="mt-2 flex items-baseline gap-1.5">
                                        <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-primary">
                                            Integrated
                                        </h3>
                                        <span className="text-sm font-normal text-muted-foreground">
                                            /year-round
                                        </span>
                                    </div>
                                </div>

                                <p className="mt-6 mb-3.5 text-xs font-medium text-muted-foreground">
                                    Everything in Tax Preparation, plus
                                </p>
                                <ul className="space-y-2.5 text-sm text-foreground">
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Life insurance with living benefits</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>ACA health &amp; hospital coverage</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Retirement &amp; wealth planning</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Dedicated bilingual advisor support</span>
                                    </li>
                                </ul>
                            </div>
                            <button
                                type="button"
                                onClick={() => onBookClick?.(true)}
                                className="relative z-10 mt-10 w-fit px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                            >
                                Discuss this plan
                            </button>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-surface border border-border/70 rounded-2xl p-7 sm:p-8 min-h-[400px] flex flex-col justify-between">
                            <div>
                                <div className="pb-6 border-b border-border/70">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Business &amp; Immigration
                                    </p>
                                    <div className="mt-2 flex items-baseline gap-1.5">
                                        <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-primary">
                                            Custom
                                        </h3>
                                        <span className="text-sm font-normal text-muted-foreground">
                                            /team
                                        </span>
                                    </div>
                                </div>

                                <p className="mt-6 mb-3.5 text-xs font-medium text-muted-foreground">
                                    Everything in Complete, plus
                                </p>
                                <ul className="space-y-2.5 text-sm text-foreground">
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>LLC &amp; corporate incorporation</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Business payroll &amp; tax planning</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Document translation &amp; notary</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                        <span>Immigration filing assistance</span>
                                    </li>
                                </ul>
                            </div>
                            <button
                                type="button"
                                onClick={() => onBookClick?.(true)}
                                className="mt-10 w-fit px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                            >
                                Discuss business support
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 07: Client Stories */}
            <section id="testimonials" className="py-16 md:py-24 bg-background border-t border-border/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                        07 · Client stories
                    </p>
                    <div className="grid md:grid-cols-12 gap-6 items-end mb-10">
                        <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                            More time for what matters.
                        </h2>
                        <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                            When your returns, business filings, and insurance policies are in steady hands, you can put your energy where it belongs.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7">
                            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-muted border border-border/70">
                                <img
                                    src={clientStoryPhoto}
                                    alt="Small business owner supported by Pneuma & DoctorTax"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="bg-surface border border-border/70 rounded-2xl p-7 sm:p-9">
                                <p className="text-xs font-medium text-muted-foreground mb-5">
                                    {currentStory.label}
                                </p>
                                <blockquote className="font-serif text-xl sm:text-2xl text-primary leading-snug italic">
                                    &ldquo;{currentStory.quote}&rdquo;
                                </blockquote>
                                <div className="mt-6 pt-5 border-t border-border/70">
                                    <p className="font-semibold text-sm text-primary">
                                        {currentStory.author}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {currentStory.role}
                                    </p>
                                </div>

                                <div className="mt-7 flex items-center justify-between gap-4">
                                    <button
                                        type="button"
                                        onClick={() => onBookClick?.(true)}
                                        className="text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                        Find the support you need
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </button>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={prevStory}
                                            aria-label="Previous client story"
                                            className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-primary hover:border-primary/40 transition-colors cursor-pointer"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={nextStory}
                                            aria-label="Next client story"
                                            className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-primary hover:border-primary/40 transition-colors cursor-pointer"
                                        >
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 08: Your Advisory Team */}
            <section className="py-16 md:py-24 bg-background border-t border-border/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                        08 · Your advisory team
                    </p>
                    <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
                        <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                            Good with numbers. Better with people.
                        </h2>
                        <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                            Meet the Enrolled Agents, insurance specialists, and bilingual advisors bringing experience and care to your plan.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {advisors.map((advisor) => (
                            <div key={advisor.name} className="group">
                                <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-muted border border-border/70">
                                    <img
                                        src={advisor.image}
                                        alt={`${advisor.name} — ${advisor.role}`}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                                    />
                                </div>
                                <div className="mt-4">
                                    <h3 className="font-serif text-lg font-bold text-primary">
                                        {advisor.name}
                                    </h3>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {advisor.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 09: Considered Advice / Resources */}
            <section className="py-16 md:py-24 bg-background border-t border-border/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                        09 · Pneuma &amp; DoctorTax guides
                    </p>
                    <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
                        <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                            Considered advice. Everyday clarity.
                        </h2>
                        <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                            Straightforward perspectives for managing taxes, insurance protection, and professional growth.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                        {/* Featured Left Card */}
                        <Link
                            to="/services/$serviceId"
                            params={{ serviceId: "tax-preparation" }}
                            className="lg:col-span-6 bg-surface border border-border/70 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/40 transition-colors group"
                        >
                            <div>
                                <div className="rounded-xl overflow-hidden aspect-[16/9] bg-muted mb-6">
                                    <img
                                        src={conferencePhoto}
                                        alt="Advisors reviewing financial projections"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground mb-2">
                                    01 · Tax strategy · Guide
                                </p>
                                <h3 className="font-serif text-2xl font-bold text-primary leading-snug">
                                    How year-round tax planning reduces surprises before April.
                                </h3>
                                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                                    A practical look at deductions, entity elections, and quarterly estimates that protect your bottom line.
                                </p>
                            </div>
                            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary underline underline-offset-4 group-hover:text-accent transition-colors">
                                Explore Tax Preparation
                                <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>

                        {/* 2 Stacked Right Cards */}
                        <div className="lg:col-span-6 flex flex-col gap-6">
                            <Link
                                to="/services/$serviceId"
                                params={{ serviceId: "comprehensive-insurance" }}
                                className="flex-1 bg-surface border border-border/70 rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-center hover:border-primary/40 transition-colors group"
                            >
                                <div className="w-full sm:w-40 aspect-[4/3] rounded-xl overflow-hidden bg-muted shrink-0">
                                    <img
                                        src={officeLobbyPhoto}
                                        alt="Pneuma advisory office"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1.5">
                                        02 · Protection · Insurance
                                    </p>
                                    <h3 className="font-serif text-xl font-bold text-primary leading-snug">
                                        Understanding life insurance with living benefits.
                                    </h3>
                                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 group-hover:text-accent transition-colors">
                                        Explore coverage
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </span>
                                </div>
                            </Link>

                            <Link
                                to="/career"
                                className="flex-1 bg-surface border border-border/70 rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-center hover:border-primary/40 transition-colors group"
                            >
                                <div className="w-full sm:w-40 aspect-[4/3] rounded-xl overflow-hidden bg-muted shrink-0">
                                    <img
                                        src={advisorTaxPhoto}
                                        alt="Doctor Tax School mentorship"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1.5">
                                        03 · Training · Doctor Tax School
                                    </p>
                                    <h3 className="font-serif text-xl font-bold text-primary leading-snug">
                                        Build your career with Doctor Tax School &amp; software support.
                                    </h3>
                                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 group-hover:text-accent transition-colors">
                                        View careers &amp; training
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
