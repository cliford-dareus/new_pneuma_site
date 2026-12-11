import {ArrowUpRight} from "lucide-react";

type HeroProps = {
    isScheduleClick: (state: boolean) => void;
};

export default function Hero({isScheduleClick}: HeroProps) {
    const yearsInPractice = new Date().getFullYear() - 2005;

    const scrollToServices = () => {
        const el = document.getElementById("services");
        if (el) {
            el.scrollIntoView({behavior: "smooth"});
        }
    };

    return (
        <section className="pt-4 pb-12 md:pt-6 md:pb-20 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden border border-border/70 rounded-3xl p-6 sm:p-8 lg:p-12">
                    {/* Ambient Brand Glow + Halftone Matrix Texture */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                    >
                        <div className="absolute -top-28 -left-24 w-[480px] h-[320px] rounded-full bg-accent/20 blur-3xl" />
                        <div className="absolute -top-14 left-12 w-[300px] h-[200px] rounded-full bg-secondary/5 blur-3xl" />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                        <svg className="absolute inset-0 w-full h-full opacity-5">
                            <defs>
                                <pattern
                                    id="pneumaHalftoneHero"
                                    width="5"
                                    height="5"
                                    patternUnits="userSpaceOnUse"
                                >
                                    <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#pneumaHalftoneHero)" />
                        </svg>
                    </div>

                    <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
                        {/* Left Column */}
                        <div className="lg:col-span-6 flex flex-col justify-between py-2">
                            <div>
                                <p className="text-xs font-medium tracking-wide text-muted-foreground mb-5">
                                    Tax preparation, insurance &amp; advisory
                                </p>

                                <h1 className="font-serif font-bold text-primary leading-[1.08] tracking-tight text-balance text-4xl sm:text-5xl lg:text-[3.5rem] mb-6">
                                    Secure your future.{" "}
                                    <span className="italic font-normal text-foreground">
                                    A clearer way forward.
                                </span>
                                </h1>

                                <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
                                    Expert tax preparation, comprehensive insurance solutions, and strategic business
                                    consulting tailored for families and growing companies.
                                </p>

                                {/* Actions */}
                                <div className="mt-8 flex flex-wrap items-center gap-5">
                                    <button
                                        type="button"
                                        onClick={() => isScheduleClick(true)}
                                        className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                        Request a Consultation
                                    </button>
                                    <button
                                        type="button"
                                        onClick={scrollToServices}
                                        className="inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                        Explore our services
                                        <ArrowUpRight className="w-4 h-4"/>
                                    </button>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-border/80">
                                <div className="grid grid-cols-3 gap-4 sm:gap-6">
                                    <div>
                                        <p className="text-2xl sm:text-3xl font-sans font-bold text-primary tabular-nums">
                                            {yearsInPractice}+
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Years in practice
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-2xl sm:text-3xl font-sans font-bold text-primary tabular-nums">
                                            10k+
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Clients served
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-2xl sm:text-3xl font-sans font-bold text-primary tabular-nums">
                                            1 team
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Year-round support
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Editorial Portrait */}
                        <div className="lg:col-span-6">
                            <div
                                className="relative h-full min-h-[420px] sm:min-h-[520px] rounded-2xl overflow-hidden bg-muted border border-border/70">
                                <img
                                    src="/assets/aistudio/milfort-pic_4x_b53b5e44.webp"
                                    alt="Senior financial and tax advisor at Pneuma & DoctorTax"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover object-center"
                                />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/>
                                <div
                                    className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 bg-primary/90 backdrop-blur-sm text-white rounded-xl px-5 py-4 border border-white/10">
                                    <p className="font-semibold text-sm">Pneuma &amp; DoctorTax Advisors</p>
                                    <p className="text-xs text-white/75 mt-0.5">
                                        IRS Enrolled Agents &amp; Licensed Insurance Specialists · Since 2005
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Trust & Credential Strip */}
                    <div
                        className="mt-12 pt-6 pb-2 border-t border-border/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <p className="text-xs font-medium text-muted-foreground shrink-0">
                            Trusted across South Florida &amp; nationwide
                        </p>
                        <div
                            className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-10 text-sm font-serif font-semibold text-primary/80">
                            <span>IRS Enrolled Agents</span>
                            <span>Doctor Tax School</span>
                            <span>Life &amp; Health Licensed</span>
                            <span>Bilingual Advisory</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}