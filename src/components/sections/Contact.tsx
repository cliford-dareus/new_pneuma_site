import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import heroPortrait from "@assets/images/hero_managing_partner_1796677991936.jpg";

const serviceOptions = [
    "Tax Preparation & Planning",
    "Comprehensive Insurance",
    "Business Consulting",
    "Immigration & Translation",
];

export default function Contact() {
    const [state, handleSubmit] = useForm("mlgvawgo");
    const [selectedService, setSelectedService] = useState(serviceOptions[0]);

    return (
        <section id="contact" className="pt-4 bg-background">
            <div className="relative overflow-hidden bg-[#021624] text-primary-foreground rounded-t-3xl pt-16 md:pt-24">
                {/* Ambient Brand Glow + Halftone Matrix Texture (flows seamlessly into Footer) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute -top-28 -left-24 w-[480px] h-[320px] rounded-full bg-accent/30 blur-3xl" />
                    <div className="absolute -top-14 left-12 w-[300px] h-[200px] rounded-full bg-secondary/15 blur-3xl" />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/15 to-transparent" />
                    <svg className="absolute inset-0 w-full h-full opacity-55">
                        <defs>
                            <pattern
                                id="pneumaHalftoneContact"
                                width="5"
                                height="5"
                                patternUnits="userSpaceOnUse"
                            >
                                <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#pneumaHalftoneContact)" />
                    </svg>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Tier 1: Signature Editorial Header */}
                    <div className="pb-10 md:pb-12 border-b border-white/10">
                        <p className="text-xs font-medium tracking-wide text-secondary mb-4">
                            11 · Let&apos;s start a conversation
                        </p>
                        <div className="grid md:grid-cols-12 gap-6 items-end">
                            <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08] tracking-tight text-balance">
                                Your next chapter starts with clarity.
                            </h2>
                            <p className="md:col-span-6 text-primary-foreground/80 text-base leading-relaxed">
                                Select what you&apos;d like help with and share a few details. An advisor from Pneuma &amp; DoctorTax will follow up within one business day to arrange your consultation.
                            </p>
                        </div>
                    </div>

                    {/* Tier 2: Architectural Form + Hairline-Divided Channels */}
                    <div className="pt-10 md:pt-12 pb-16 md:pb-20 border-b border-white/10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        {/* Left Column: Consultation Form */}
                        <div className="lg:col-span-8">
                            <div className="bg-white/[0.04] border border-white/12 rounded-2xl p-6 sm:p-8 lg:p-10">
                                {state.succeeded ? (
                                    <div className="py-12 text-center space-y-4">
                                        <div className="w-12 h-12 rounded-full bg-secondary/20 text-secondary flex items-center justify-center mx-auto">
                                            <CheckCircle2 className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-serif text-2xl font-bold text-white">
                                            Thank you for reaching out
                                        </h3>
                                        <p className="text-sm text-primary-foreground/80 max-w-md mx-auto leading-relaxed">
                                            Your inquiry has been received. An advisor from Pneuma &amp; DoctorTax will follow up within one business day.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Interactive Service Selector */}
                                        <div>
                                            <p className="block text-xs font-medium text-primary-foreground/75 mb-3">
                                                What support are you looking for?
                                            </p>
                                            <input type="hidden" name="service" value={selectedService} />
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                                {serviceOptions.map((option) => {
                                                    const isSelected = selectedService === option;
                                                    return (
                                                        <button
                                                            key={option}
                                                            type="button"
                                                            onClick={() => setSelectedService(option)}
                                                            className={`px-4 py-2.5 rounded-lg text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                                                                isSelected
                                                                    ? "bg-white text-primary border-white"
                                                                    : "bg-white/[0.03] text-white/80 border-white/12 hover:border-secondary/40 hover:text-white"
                                                            }`}
                                                        >
                                                            {option}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                            <ValidationError prefix="Service" field="service" errors={state.errors} />
                                        </div>

                                        {/* 3-Column Contact Details Row */}
                                        <div className="grid sm:grid-cols-3 gap-4 pt-2 border-t border-white/10">
                                            <div>
                                                <label htmlFor="contact-name" className="block text-xs font-medium text-primary-foreground/80 mb-2">
                                                    Your name
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    name="name"
                                                    type="text"
                                                    required
                                                    placeholder="Full name"
                                                    className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
                                                />
                                                <ValidationError prefix="Name" field="name" errors={state.errors} />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-email" className="block text-xs font-medium text-primary-foreground/80 mb-2">
                                                    Email address
                                                </label>
                                                <input
                                                    id="contact-email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    placeholder="you@example.com"
                                                    className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
                                                />
                                                <ValidationError prefix="Email" field="email" errors={state.errors} />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-phone" className="block text-xs font-medium text-primary-foreground/80 mb-2">
                                                    Phone number
                                                </label>
                                                <input
                                                    id="contact-phone"
                                                    name="phone"
                                                    type="tel"
                                                    placeholder="(305) 555-0123"
                                                    className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
                                                />
                                                <ValidationError prefix="Phone" field="phone" errors={state.errors} />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="contact-message" className="block text-xs font-medium text-primary-foreground/80 mb-2">
                                                Tell us about your situation
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                rows={3}
                                                required
                                                placeholder="Share your tax, insurance, business, or filing goals..."
                                                className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors resize-none"
                                            />
                                            <ValidationError prefix="Message" field="message" errors={state.errors} />
                                        </div>

                                        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <p className="text-xs text-primary-foreground/60">
                                                By sending this request, you agree to be contacted about your inquiry.
                                            </p>
                                            <button
                                                type="submit"
                                                disabled={state.submitting}
                                                className="w-fit px-6 py-3 bg-white text-primary text-xs sm:text-sm font-semibold rounded-lg hover:bg-secondary hover:text-primary transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
                                            >
                                                {state.submitting ? "Sending request..." : "Send consultation request"}
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Hairline-Divided Direct Channels & Advisor Preview */}
                        <div className="lg:col-span-4 flex flex-col justify-between h-full">
                            <div className="divide-y divide-white/10">
                                <div className="pb-6">
                                    <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/50 mb-2.5">
                                        Direct Contact
                                    </p>
                                    <p className="text-sm font-medium text-white">
                                        contact@pneumafinancial.com
                                    </p>
                                    <p className="text-sm text-white/80 tabular-nums mt-1">
                                        (305) 555-0123 &middot; +1 (305) 336-4390
                                    </p>
                                </div>

                                <div className="py-6">
                                    <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/50 mb-2.5">
                                        North Miami Beach Office
                                    </p>
                                    <p className="text-sm text-white/90 leading-relaxed">
                                        633 NE 167 St Suite 1011
                                        <br />
                                        North Miami Beach, FL 33162
                                    </p>
                                </div>

                                <div className="py-6">
                                    <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/50 mb-2.5">
                                        Consultation Hours
                                    </p>
                                    <p className="text-sm text-white/90 tabular-nums">
                                        Monday&ndash;Friday, 9:00 AM &ndash; 6:00 PM
                                    </p>
                                    <p className="text-xs text-white/60 mt-1">
                                        In-office &amp; remote appointments
                                    </p>
                                </div>
                            </div>

                            {/* Advisor Preview Card */}
                            <div className="mt-4 bg-white/[0.04] border border-white/10 rounded-xl p-4 flex items-center gap-4">
                                <img
                                    src={heroPortrait}
                                    alt="Senior Advisor"
                                    referrerPolicy="no-referrer"
                                    className="w-12 h-12 rounded-lg object-cover object-top shrink-0"
                                />
                                <div>
                                    <p className="text-xs text-secondary">Your first conversation</p>
                                    <p className="text-sm font-semibold text-white">Pneuma &amp; DoctorTax Team</p>
                                    <p className="text-xs text-primary-foreground/70">A real person. A clear next step.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

