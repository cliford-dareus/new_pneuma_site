import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import heroPortrait from "@assets/images/hero_managing_partner_1796677991936.jpg";

export default function Contact() {
    const [state, handleSubmit] = useForm("mlgvawgo");

    return (
        <section id="contact" className="pt-4 bg-background">
            <div className="relative overflow-hidden bg-[#021624] text-primary-foreground rounded-t-3xl pt-16 md:pt-20">
                {/* Ambient Brand Glow + Halftone Matrix Texture (flows into Footer) */}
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
                    <div className="pb-16 md:pb-20 border-b border-white/10 grid lg:grid-cols-12 gap-12 items-start">
                        {/* Left Column */}
                        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                            <div className="space-y-5">
                                <p className="text-xs font-medium tracking-wide text-secondary">
                                    11 · Let&apos;s start a conversation
                                </p>
                                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-[1.1] tracking-tight text-balance">
                                    Your next chapter starts with clarity.
                                </h2>
                                <p className="text-primary-foreground/80 text-base leading-relaxed">
                                    Tell us a little about your tax, insurance, or business goals. We&apos;ll arrange an introductory consultation and show you where we can help.
                                </p>

                                <div className="pt-4 space-y-2 text-sm text-primary-foreground/85">
                                    <p className="font-medium text-white">contact@pneumafinancial.com</p>
                                    <p className="tabular-nums">(305) 555-0123 · +1 (305) 336-4390</p>
                                    <p className="text-primary-foreground/65 pt-2">
                                        633 NE 167 St Suite 1011, North Miami Beach, FL 33162
                                    </p>
                                    <p className="text-primary-foreground/65">
                                        Monday–Friday, 9:00–18:00 · In-office &amp; remote consultations
                                    </p>
                                </div>
                            </div>

                            {/* Advisor Preview Strip */}
                            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4 max-w-sm">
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

                        {/* Right Column: Form */}
                        <div className="lg:col-span-7">
                            <div className="bg-white/5 border border-white/12 rounded-2xl p-6 sm:p-8 lg:p-10">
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
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-5">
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
                                                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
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
                                                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
                                                />
                                                <ValidationError prefix="Email" field="email" errors={state.errors} />
                                            </div>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label htmlFor="contact-phone" className="block text-xs font-medium text-primary-foreground/80 mb-2">
                                                    Phone number
                                                </label>
                                                <input
                                                    id="contact-phone"
                                                    name="phone"
                                                    type="tel"
                                                    placeholder="(305) 555-0123"
                                                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
                                                />
                                                <ValidationError prefix="Phone" field="phone" errors={state.errors} />
                                            </div>
                                            <div>
                                                <label htmlFor="contact-service" className="block text-xs font-medium text-primary-foreground/80 mb-2">
                                                    Service interested in
                                                </label>
                                                <select
                                                    id="contact-service"
                                                    name="service"
                                                    className="w-full px-4 py-3 rounded-lg bg-[#051f30] border border-white/15 text-sm text-white focus:outline-none focus:border-secondary transition-colors"
                                                >
                                                    <option value="">Select a service...</option>
                                                    <option value="Tax Preparation">Tax Preparation &amp; Planning</option>
                                                    <option value="Comprehensive Insurance">Comprehensive Insurance</option>
                                                    <option value="Business Consulting">Business Consulting</option>
                                                    <option value="Immigration">Immigration &amp; Translation</option>
                                                </select>
                                                <ValidationError prefix="Service" field="service" errors={state.errors} />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="contact-message" className="block text-xs font-medium text-primary-foreground/80 mb-2">
                                                What support are you looking for?
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                rows={4}
                                                required
                                                placeholder="Tell us a bit about what you're looking for..."
                                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors resize-none"
                                            />
                                            <ValidationError prefix="Message" field="message" errors={state.errors} />
                                        </div>

                                        <div className="pt-1 space-y-3">
                                            <p className="text-xs text-primary-foreground/60">
                                                By sending this request, you agree to be contacted about your inquiry.
                                            </p>
                                            <button
                                                type="submit"
                                                disabled={state.submitting}
                                                className="w-full py-3.5 px-6 bg-white text-primary text-sm font-semibold rounded-lg hover:bg-secondary hover:text-primary transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                                            >
                                                {state.submitting ? "Sending request..." : "Send consultation request"}
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
