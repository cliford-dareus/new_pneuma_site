import heroPortrait from "@assets/images/hero_managing_partner_1796677991936.jpg";
import { ArrowRight } from "lucide-react";

type HeroProps = {
    isScheduleClick: (state: boolean) => void;
};

export default function Hero({ isScheduleClick }: HeroProps) {
    const yearsInPractice = new Date().getFullYear() - 2005;

    const scrollToServices = () => {
        const el = document.getElementById("services");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="pt-4 pb-10 md:pt-6 md:pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Hero Card */}
                <div className="bg-surface border border-border/70 rounded-3xl p-6 sm:p-8 lg:p-12">
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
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
                                    Expert tax preparation, comprehensive insurance solutions, and strategic business consulting tailored for families and growing companies.
                                </p>
                            </div>

                            <div className="mt-10 pt-8 border-t border-border/70 space-y-7">
                                {/* 3 Clean Metrics */}
                                <div className="grid grid-cols-3 gap-4 sm:gap-6">
                                    <div>
                                        <p className="text-2xl sm:text-3xl font-serif font-bold text-primary tabular-nums">
                                            {yearsInPractice}+
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Years in practice
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-2xl sm:text-3xl font-serif font-bold text-primary tabular-nums">
                                            10k+
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Clients served
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-2xl sm:text-3xl font-serif font-bold text-primary tabular-nums">
                                            1 team
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Year-round support
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => isScheduleClick(true)}
                                        className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                        Request a Consultation
                                    </button>
                                    <button
                                        type="button"
                                        onClick={scrollToServices}
                                        className="px-6 py-3 bg-background border border-border text-primary text-sm font-medium rounded-full hover:border-primary/40 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                                    >
                                        Explore our services
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Editorial Portrait */}
                        <div className="lg:col-span-6">
                            <div className="relative h-full min-h-[380px] sm:min-h-[460px] rounded-2xl overflow-hidden bg-muted">
                                <img
                                    src={heroPortrait}
                                    alt="Senior financial and tax advisor at Pneuma & DoctorTax"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                                <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 bg-primary/90 backdrop-blur-sm text-white rounded-xl px-5 py-4 border border-white/10">
                                    <p className="font-semibold text-sm">Pneuma &amp; DoctorTax Advisors</p>
                                    <p className="text-xs text-white/75 mt-0.5">
                                        IRS Enrolled Agents &amp; Licensed Insurance Specialists · Since 2005
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trust & Credential Strip */}
                <div className="mt-8 px-2 py-4 border-b border-border/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-xs font-medium text-muted-foreground shrink-0">
                        Trusted across South Florida &amp; nationwide
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-10 text-sm font-serif font-semibold text-primary/80">
                        <span>IRS Enrolled Agents</span>
                        <span>Doctor Tax School</span>
                        <span>Life &amp; Health Licensed</span>
                        <span>Bilingual Advisory</span>
                    </div>
                </div>
            </div>
        </section>
    );
}