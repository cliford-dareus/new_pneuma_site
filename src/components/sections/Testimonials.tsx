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
                        <div className="bg-surface border border-border/80 rounded-2xl p-7 flex flex-col justify-between">
                            <div>
                                <p className="text-xs font-medium text-muted-foreground mb-2">
                                    Individual &amp; Sole Prop
                                </p>
                                <h3 className="font-serif text-2xl font-bold text-primary">
                                    Tax Preparation
                                </h3>
                                <p className="text-lg font-semibold text-foreground mt-3">
                                    Tailored filing
                                </p>
                                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                                    Accurate federal and state returns built to maximize deductions and defend your filing.
                                </p>
                                <ul className="mt-6 pt-6 border-t border-border/70 space-y-3 text-sm text-foreground">
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>W-2 &amp; 1099 preparation</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>Self-employed deduction review</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>IRS audit defense support</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>Year-round advisor access</span>
                                    </li>
                                </ul>
                            </div>
                            <button
                                type="button"
                                onClick={() => onBookClick?.(true)}
                                className="mt-8 w-full py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                            >
                                Discuss tax filing
                            </button>
                        </div>

                        {/* Card 2: Featured Dark Navy */}
                        <div className="bg-primary text-primary-foreground rounded-2xl p-7 flex flex-col justify-between shadow-lg">
                            <div>
                                <p className="text-xs font-medium text-secondary mb-2">
                                    Recommended
                                </p>
                                <h3 className="font-serif text-2xl font-bold text-white">
                                    Complete Tax &amp; Shield
                                </h3>
                                <p className="text-lg font-semibold text-secondary mt-3">
                                    Integrated strategy
                                </p>
                                <p className="text-sm text-primary-foreground/80 mt-3 leading-relaxed">
                                    Unified tax planning paired with life, health, and retirement protection under one roof.
                                </p>
                                <ul className="mt-6 pt-6 border-t border-white/15 space-y-3 text-sm text-white/90">
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-secondary shrink-0" />
                                        <span>Everything in Tax Preparation</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-secondary shrink-0" />
                                        <span>Life insurance with living benefits</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-secondary shrink-0" />
                                        <span>ACA health &amp; hospital coverage</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-secondary shrink-0" />
                                        <span>Retirement &amp; wealth planning</span>
                                    </li>
                                </ul>
                            </div>
                            <button
                                type="button"
                                onClick={() => onBookClick?.(true)}
                                className="mt-8 w-full py-3 bg-white text-primary text-sm font-semibold rounded-lg hover:bg-secondary hover:text-primary transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                            >
                                Discuss this plan
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-surface border border-border/80 rounded-2xl p-7 flex flex-col justify-between">
                            <div>
                                <p className="text-xs font-medium text-muted-foreground mb-2">
                                    Growth &amp; Compliance
                                </p>
                                <h3 className="font-serif text-2xl font-bold text-primary">
                                    Business &amp; Immigration
                                </h3>
                                <p className="text-lg font-semibold text-foreground mt-3">
                                    Let&apos;s talk
                                </p>
                                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                                    Entity formation, payroll, certified translation, and immigration preparation for growing teams.
                                </p>
                                <ul className="mt-6 pt-6 border-t border-border/70 space-y-3 text-sm text-foreground">
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>LLC &amp; corporate incorporation</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>Business payroll &amp; tax planning</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>Document translation &amp; notary</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Check className="w-4 h-4 text-accent shrink-0" />
                                        <span>Immigration filing assistance</span>
                                    </li>
                                </ul>
                            </div>
                            <button
                                type="button"
                                onClick={() => onBookClick?.(true)}
                                className="mt-8 w-full py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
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
