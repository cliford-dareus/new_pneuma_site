import {useState} from "react";
import {ArrowRight, Check, ChevronLeft, ChevronRight} from "lucide-react";
import {Link} from "@tanstack/react-router";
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
        service: "Tax Preparation",
        quote: "Pneuma Financials transformed how I manage my business taxes. Their proactive approach saved me thousands this year alone.",
        author: "Sarah Jenkins",
        role: "CEO, TechStart Inc.",
        label: "TechStart Inc. · Client Story",
        outcome: "Proactive tax planning & multi-state business filing",
    },
    {
        service: "Complete Tax & Shield",
        quote: "Finding the right insurance felt impossible until I spoke with the team at Pneuma. They explained everything clearly and got me better coverage for less.",
        author: "Michael Ross",
        role: "Homeowner & Policyholder",
        label: "Family Protection · Client Story",
        outcome: "Life coverage with living benefits & ACA health review",
    },
    {
        service: "Business & Immigration",
        quote: "Professional, reliable, and incredibly knowledgeable. I've trusted them with both my personal and business finances for over a decade.",
        author: "David Chen",
        role: "Restaurant Owner",
        label: "Hospitality Group · Client Story",
        outcome: "Over 10 years of combined personal & business advisory",
    },
];

export default function Testimonials({onBookClick}: TestimonialsProps) {
    const [activeStory, setActiveStory] = useState(0);
    const currentStory = clientStories[activeStory];

    const prevStory = () =>
        setActiveStory((prev) => (prev - 1 + clientStories.length) % clientStories.length);
    const nextStory = () =>
        setActiveStory((prev) => (prev + 1) % clientStories.length);

    const advisors = [
        {
            specialty: "Tax Preparation",
            name: "Elena Navarro, EA",
            role: "Managing Tax Partner",
            image: advisorTaxPhoto,
            highlights: [
                "Federal & multi-state returns",
                "IRS representation & planning",
            ],
            cta: "Meet with Elena",
            featured: false,
        },
        {
            specialty: "Complete Tax & Shield",
            name: "Marcus Lin, CLU",
            role: "Insurance & Living Benefits Lead",
            image: advisorInsurancePhoto,
            highlights: [
                "Life coverage with living benefits",
                "ACA health & retirement strategy",
            ],
            cta: "Meet with Marcus",
            featured: true,
        },
        {
            specialty: "Business & Immigration",
            name: "Camila Reyes",
            role: "Business & Immigration Advisory",
            image: advisorServicesPhoto,
            highlights: [
                "LLC & S-Corp formation",
                "Certified translation & USCIS forms",
            ],
            cta: "Meet with Camila",
            featured: false,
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
                            Choose the tax, insurance, or business support you need today, with room to grow as your
                            household or company expands.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 items-stretch">
                        {/* Card 1 */}
                        <div
                            className="bg-surface border border-border/70 rounded-2xl p-7 sm:p-8 min-h-[400px] flex flex-col justify-between">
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
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>W-2 &amp; 1099 preparation</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>Self-employed deduction review</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>IRS audit defense support</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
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
                        <div
                            className="relative overflow-hidden bg-surface border border-border/70 rounded-2xl p-7 sm:p-8 min-h-[400px] flex flex-col justify-between">
                            {/* Brand-tinted atmospheric bottom glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-56"
                            >
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-secondary/55 via-accent/15 to-transparent"/>
                                <div
                                    className="absolute -bottom-10 -left-10 w-56 h-40 rounded-full bg-primary/15 blur-2xl"/>
                                <div
                                    className="absolute -bottom-8 left-1/3 w-52 h-36 rounded-full bg-accent/30 blur-2xl"/>
                                <div
                                    className="absolute -bottom-10 -right-8 w-56 h-40 rounded-full bg-secondary/75 blur-2xl"/>
                                <svg
                                    viewBox="0 0 400 180"
                                    preserveAspectRatio="none"
                                    className="absolute inset-x-0 bottom-0 w-full h-40 opacity-35 mix-blend-multiply"
                                >
                                    <defs>
                                        <linearGradient id="pneumaFade" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0"/>
                                            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.65"/>
                                            <stop offset="100%" stopColor="#ffffff" stopOpacity="1"/>
                                        </linearGradient>
                                        <mask id="pneumaMask">
                                            <rect width="400" height="180" fill="url(#pneumaFade)"/>
                                        </mask>
                                    </defs>
                                    <g mask="url(#pneumaMask)">
                                        <polygon points="0,180 0,95 95,140" fill="#00395c" fillOpacity="0.22"/>
                                        <polygon points="0,180 95,140 165,180" fill="#16bd4c" fillOpacity="0.32"/>
                                        <polygon points="95,140 185,105 165,180" fill="#8ff6ae" fillOpacity="0.55"/>
                                        <polygon points="185,105 275,145 165,180" fill="#16bd4c" fillOpacity="0.26"/>
                                        <polygon points="275,145 165,180 315,180" fill="#00395c" fillOpacity="0.16"/>
                                        <polygon points="185,105 320,85 275,145" fill="#8ff6ae" fillOpacity="0.45"/>
                                        <polygon points="320,85 400,120 275,145" fill="#16bd4c" fillOpacity="0.30"/>
                                        <polygon points="275,145 400,120 400,180 315,180" fill="#8ff6ae"
                                                 fillOpacity="0.55"/>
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
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>Life insurance with living benefits</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>ACA health &amp; hospital coverage</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>Retirement &amp; wealth planning</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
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
                        <div
                            className="bg-surface border border-border/70 rounded-2xl p-7 sm:p-8 min-h-[400px] flex flex-col justify-between">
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
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>LLC &amp; corporate incorporation</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>Business payroll &amp; tax planning</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>Document translation &amp; notary</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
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
                            When your returns, business filings, and insurance policies are in steady hands, you can put
                            your energy where it belongs.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                        {/* Left Photo Frame with Midnight-Navy + Halftone bridge */}
                        <div className="lg:col-span-7">
                            <div
                                className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:h-full lg:aspect-auto min-h-[300px] bg-[#021624] border border-border/70">
                                <img
                                    src={clientStoryPhoto}
                                    alt="Small business owner supported by Pneuma & DoctorTax"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#021624]/90 via-[#021624]/40 to-transparent"
                                />
                                <svg
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24 opacity-45"
                                >
                                    <defs>
                                        <pattern
                                            id="storyHalftone"
                                            width="5"
                                            height="5"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <circle cx="1.5" cy="1.5" r="0.9" fill="#021624"/>
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#storyHalftone)"/>
                                </svg>
                                <div
                                    className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                                    <span className="text-xs font-medium tracking-wide text-secondary">
                                        {currentStory.label}
                                    </span>
                                    <span className="text-xs font-medium tabular-nums text-white/80">
                                        0{activeStory + 1} / 0{clientStories.length}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right Story Card matching Support that fits & Advisory team */}
                        <div className="lg:col-span-5">
                            <div
                                className="relative overflow-hidden bg-surface border border-border/70 rounded-2xl p-7 sm:p-8 h-full flex flex-col justify-between">
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-44"
                                >
                                    <div
                                        className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-accent/15 to-transparent"/>
                                    <div
                                        className="absolute -bottom-10 -left-8 w-48 h-32 rounded-full bg-primary/15 blur-2xl"/>
                                    <div
                                        className="absolute -bottom-8 right-0 w-52 h-36 rounded-full bg-secondary/65 blur-2xl"/>
                                </div>

                                <div className="relative z-10">
                                    <div className="pb-5 border-b border-border/70">
                                        <p className="text-xs font-medium text-muted-foreground">
                                            {currentStory.service}
                                        </p>
                                        <h3 className="mt-1.5 font-sans text-2xl font-bold tracking-tight text-primary">
                                            {currentStory.author}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mt-0.5">
                                            {currentStory.role}
                                        </p>
                                    </div>

                                    <blockquote
                                        className="mt-6 font-serif text-xl sm:text-[22px] text-primary leading-snug italic">
                                        &ldquo;{currentStory.quote}&rdquo;
                                    </blockquote>

                                    <div className="mt-5 flex items-center gap-2.5 text-xs sm:text-sm text-foreground">
                                        <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                        <span>{currentStory.outcome}</span>
                                    </div>
                                </div>

                                <div
                                    className="relative z-10 mt-8 pt-5 border-t border-border/60 flex items-center justify-between gap-4">
                                    <button
                                        type="button"
                                        onClick={() => onBookClick?.(true)}
                                        className="w-fit px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                                    >
                                        Find the support you need
                                    </button>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={prevStory}
                                            aria-label="Previous client story"
                                            className="w-8 h-8 rounded-lg border border-border/80 bg-background/90 flex items-center justify-center text-primary hover:border-primary/40 transition-colors cursor-pointer"
                                        >
                                            <ChevronLeft className="w-4 h-4"/>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={nextStory}
                                            aria-label="Next client story"
                                            className="w-8 h-8 rounded-lg border border-border/80 bg-background/90 flex items-center justify-center text-primary hover:border-primary/40 transition-colors cursor-pointer"
                                        >
                                            <ChevronRight className="w-4 h-4"/>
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
                            Meet the Enrolled Agents, insurance specialists, and bilingual advisors bringing experience
                            and care to your plan.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 items-stretch">
                        {advisors.map((advisor, idx) => (
                            <div
                                key={advisor.name}
                                className="relative overflow-hidden bg-surface border border-border/70 rounded-2xl flex flex-col justify-between group"
                            >
                                {advisor.featured && (
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-44"
                                    >
                                        <div
                                            className="absolute inset-0 bg-gradient-to-t from-secondary/45 via-accent/15 to-transparent"/>
                                        <div
                                            className="absolute -bottom-10 -left-8 w-48 h-32 rounded-full bg-primary/15 blur-2xl"/>
                                        <div
                                            className="absolute -bottom-8 right-0 w-52 h-36 rounded-full bg-secondary/70 blur-2xl"/>
                                    </div>
                                )}

                                {/* Portrait framed with Midnight-Navy + Halftone bridge */}
                                <div className="relative rounded-xl overflow-hidden aspect-[4/4.2] mb-6">
                                    <img
                                        src={advisor.image}
                                        alt={`${advisor.name} — ${advisor.role}`}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#021624]/85 via-[#021624]/30 to-transparent"
                                    />
                                    <svg
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-16 opacity-45"
                                    >
                                        <defs>
                                            <pattern
                                                id={`advisorHalftone-${idx}`}
                                                width="5"
                                                height="5"
                                                patternUnits="userSpaceOnUse"
                                            >
                                                <circle cx="1.5" cy="1.5" r="0.9" fill="#021624"/>
                                            </pattern>
                                        </defs>
                                        <rect width="100%" height="100%" fill={`url(#advisorHalftone-${idx})`}/>
                                    </svg>
                                    <span
                                        className="absolute bottom-3 left-3.5 text-[11px] font-medium tracking-wide text-secondary">
                                            {advisor.specialty}
                                        </span>
                                </div>

                                <div className="relative z-10 p-6">
                                    {/* Card Header matching Support that fits */}
                                    <div className="pb-5 border-b border-border/70">
                                        <h3 className="font-sans text-2xl font-bold tracking-tight text-primary">
                                            {advisor.name}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {advisor.role}
                                        </p>
                                    </div>

                                    <p className="mt-5 mb-3 text-xs font-medium text-muted-foreground">
                                        Focus areas
                                    </p>
                                    <ul className="space-y-2.5 text-sm text-foreground">
                                        {advisor.highlights.map((item) => (
                                            <li key={item} className="flex items-center gap-2.5">
                                                <Check className="w-3.5 h-3.5 text-primary/80 shrink-0"/>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button
                                        type="button"
                                        onClick={() => onBookClick?.(true)}
                                        className="relative z-10 mt-8 w-fit px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                                    >
                                        {advisor.cta}
                                    </button>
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
                            Straightforward perspectives for managing taxes, insurance protection, and professional
                            growth.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* Row 1: Full-Width Midnight-Navy Halftone Featured Guide */}
                        <Link
                            to="/services/$serviceId"
                            params={{serviceId: "tax-preparation"}}
                            className="relative overflow-hidden bg-[#021624] text-white border border-white/10 rounded-2xl grid lg:grid-cols-12 items-stretch hover:border-secondary/40 transition-colors group"
                        >
                            {/* Ambient Emerald/Mint Halftone Glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                            >
                                <div className="absolute -bottom-24 -left-16 w-96 h-64 rounded-full bg-accent/25 blur-3xl"/>
                                <div className="absolute -top-20 left-1/3 w-72 h-52 rounded-full bg-primary/45 blur-3xl"/>
                                <svg className="absolute inset-0 w-full h-full opacity-50">
                                    <defs>
                                        <pattern
                                            id="leadGuideHalftone"
                                            width="5"
                                            height="5"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <circle cx="1.5" cy="1.5" r="1" fill="#021624"/>
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#leadGuideHalftone)"/>
                                </svg>
                            </div>

                            <div className="relative z-10 lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                                <div>
                                    <div className="pb-6 border-b border-white/15">
                                        <p className="text-xs font-medium tracking-wide text-secondary mb-2.5">
                                            01 · Tax strategy · Featured guide
                                        </p>
                                        <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                                            How year-round tax planning reduces surprises before April.
                                        </h3>
                                        <p className="text-sm text-white/75 mt-3 leading-relaxed">
                                            A practical look at deductions, entity elections, and quarterly estimates that
                                            protect your bottom line.
                                        </p>
                                    </div>

                                    <ul className="mt-6 space-y-2.5 text-sm text-white/90">
                                        <li className="flex items-center gap-2.5">
                                            <Check className="w-3.5 h-3.5 text-secondary shrink-0"/>
                                            <span>Entity election &amp; deduction optimization</span>
                                        </li>
                                        <li className="flex items-center gap-2.5">
                                            <Check className="w-3.5 h-3.5 text-secondary shrink-0"/>
                                            <span>Quarterly estimated payment schedules</span>
                                        </li>
                                    </ul>
                                </div>

                                <span className="mt-8 w-fit px-4 py-2 bg-white text-primary text-xs font-semibold rounded-lg group-hover:bg-secondary transition-colors inline-flex items-center gap-1.5">
                                    Explore Tax Preparation
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"/>
                                </span>
                            </div>

                            <div className="relative lg:col-span-6 min-h-[240px] lg:min-h-[340px] overflow-hidden">
                                <img
                                    src={conferencePhoto}
                                    alt="Advisors reviewing financial projections"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#021624] via-[#021624]/30 to-transparent"
                                />
                            </div>
                        </Link>

                        {/* Row 2: Two Side-by-Side Surface Guide Cards */}
                        <div className="grid md:grid-cols-2 gap-6 items-stretch">
                            <Link
                                to="/services/$serviceId"
                                params={{serviceId: "comprehensive-insurance"}}
                                className="bg-surface border border-border/70 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-primary/40 transition-colors group"
                            >
                                <div>
                                    <div className="flex items-start gap-5 pb-5 border-b border-border/70">
                                        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#021624] border border-border/60 shrink-0">
                                            <img
                                                src={officeLobbyPhoto}
                                                alt="Pneuma advisory office"
                                                referrerPolicy="no-referrer"
                                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                            />
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#021624]/80 to-transparent"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground mb-1.5">
                                                02 · Protection · Insurance
                                            </p>
                                            <h3 className="font-sans text-xl font-bold tracking-tight text-primary leading-snug">
                                                Understanding life insurance with living benefits.
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                                        See how modern policies protect household income and provide access to benefits while living.
                                    </p>
                                </div>

                                <div className="mt-6 flex items-center justify-between gap-4">
                                    <span className="w-fit px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg group-hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5">
                                        Explore coverage
                                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"/>
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        Life &amp; ACA plans
                                    </span>
                                </div>
                            </Link>

                            <Link
                                to="/career"
                                className="relative overflow-hidden bg-surface border border-border/70 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-primary/40 transition-colors group"
                            >
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-32"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/35 via-accent/10 to-transparent"/>
                                </div>

                                <div className="relative z-10">
                                    <div className="flex items-start gap-5 pb-5 border-b border-border/70">
                                        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#021624] border border-border/60 shrink-0">
                                            <img
                                                src={advisorTaxPhoto}
                                                alt="Doctor Tax School mentorship"
                                                referrerPolicy="no-referrer"
                                                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                                            />
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#021624]/80 to-transparent"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground mb-1.5">
                                                03 · Training · Doctor Tax School
                                            </p>
                                            <h3 className="font-sans text-xl font-bold tracking-tight text-primary leading-snug">
                                                Build your career with Doctor Tax School &amp; software support.
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                                        Hands-on tax preparation education, bilingual mentorship, and software training for new and experienced preparers.
                                    </p>
                                </div>

                                <div className="relative z-10 mt-6 flex items-center justify-between gap-4">
                                    <span className="w-fit px-4 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-lg group-hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5">
                                        View careers &amp; training
                                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"/>
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        Mentorship &amp; software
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
