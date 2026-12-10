import { createFileRoute, Link } from '@tanstack/react-router'
import { SERVICES } from "@/components/sections/Services.tsx";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Mail, Phone } from "lucide-react";
import { Modal } from '@/components/layout/Modal';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute('/services/$serviceId')({
    loader: async ({ params: { serviceId } }) => SERVICES.find(service => service.id.toLowerCase() === serviceId),
    component: RouteComponent,
})

function RouteComponent() {
    const service = Route.useLoaderData();
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [service?.id]);

    if (!service) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
                <h1 className="font-serif text-3xl font-bold text-primary">Service not found</h1>
                <p className="text-muted-foreground">
                    The service you are looking for is unavailable. Explore our main offerings on the homepage.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
                >
                    Back to home
                </Link>
            </div>
        );
    }

    const otherServices = SERVICES.filter((s) => s.id !== service.id);

    return (
        <div className="bg-background text-foreground font-sans">
            {/* Hero */}
            <section className="pt-8 pb-12 md:pt-12 md:pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden border border-border/70 rounded-3xl p-6 sm:p-10 lg:p-12">
                        {/* Ambient Brand Glow + Subtle Halftone */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                        >
                            <div className="absolute -top-28 -left-24 w-[480px] h-[320px] rounded-full bg-accent/20 blur-3xl" />
                            <div className="absolute -top-14 left-12 w-[300px] h-[200px] rounded-full bg-secondary/10 blur-3xl" />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent" />
                            <svg className="absolute inset-0 w-full h-full opacity-5">
                                <defs>
                                    <pattern
                                        id="serviceHeroHalftone"
                                        width="5"
                                        height="5"
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#serviceHeroHalftone)" />
                            </svg>
                        </div>

                        <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                            {/* Left Intro */}
                            <div className="lg:col-span-7 flex flex-col justify-between py-1">
                                <div>
                                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                                        Service overview · {service.title}
                                    </p>
                                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary leading-[1.08] tracking-tight text-balance mb-5">
                                        {service.description.split(".")[0]}.
                                    </h1>
                                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                                        {service.long_desc}
                                    </p>

                                    <div className="mt-8 flex flex-wrap items-center gap-5">
                                        <button
                                            type="button"
                                            onClick={() => setIsBookingOpen(true)}
                                            className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                                        >
                                            Request a Consultation
                                        </button>
                                        <Link
                                            to="/about"
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors"
                                        >
                                            Meet our advisory team
                                            <ArrowUpRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>

                                <div className="mt-10 pt-6 border-t border-border/70 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-muted-foreground">
                                    <span>In-office &amp; remote appointments</span>
                                    <span>Bilingual English &amp; Creole support</span>
                                    <span>North Miami Beach &amp; nationwide</span>
                                </div>
                            </div>

                            {/* Right Midnight-Navy Service Snapshot Card */}
                            <div className="lg:col-span-5">
                                <div className="relative overflow-hidden h-full bg-[#021624] text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between border border-white/10">
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                                    >
                                        <div className="absolute -bottom-20 -right-12 w-72 h-52 rounded-full bg-accent/30 blur-3xl" />
                                        <div className="absolute -top-16 -left-10 w-56 h-40 rounded-full bg-primary/50 blur-3xl" />
                                        <svg className="absolute inset-0 w-full h-full opacity-55">
                                            <defs>
                                                <pattern
                                                    id="serviceCardHalftone"
                                                    width="5"
                                                    height="5"
                                                    patternUnits="userSpaceOnUse"
                                                >
                                                    <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                                </pattern>
                                            </defs>
                                            <rect width="100%" height="100%" fill="url(#serviceCardHalftone)" />
                                        </svg>
                                    </div>

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
                                            <div>
                                                <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-secondary">
                                                    Selected Practice
                                                </p>
                                                <h2 className="font-sans text-xl font-bold text-white mt-1">
                                                    {service.title}
                                                </h2>
                                            </div>
                                            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                                                {service.icon && <service.icon className="h-5 w-5 text-secondary" />}
                                            </div>
                                        </div>

                                        <p className="mt-5 text-xs font-medium tracking-wide uppercase text-white/55 mb-3">
                                            Explore other services
                                        </p>
                                        <div className="divide-y divide-white/10">
                                            {otherServices.map((other) => (
                                                <Link
                                                    key={other.id}
                                                    to="/services/$serviceId"
                                                    params={{ serviceId: other.id.toLowerCase() }}
                                                    className="py-3 flex items-center justify-between text-sm text-white/85 hover:text-secondary transition-colors group"
                                                >
                                                    <span>{other.title}</span>
                                                    <ArrowRight className="w-3.5 h-3.5 text-white/50 group-hover:text-secondary group-hover:translate-x-0.5 transition-all" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 md:py-20 border-t border-border/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-8 space-y-16">
                        <div>
                            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                                01 · What&apos;s included
                            </p>
                            <h2 className="font-serif text-3xl font-bold text-primary mb-8">
                                Core features &amp; capabilities
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                {service.features?.map((feature, i) => (
                                    <div
                                        key={i}
                                        className="relative overflow-hidden p-6 sm:p-7 rounded-2xl bg-surface border border-border/70 flex flex-col justify-between"
                                    >
                                        {i === 0 && (
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-28"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-t from-secondary/35 via-accent/10 to-transparent" />
                                            </div>
                                        )}
                                        <div className="relative z-10">
                                            <div className="pb-4 border-b border-border/70">
                                                <p className="text-xs font-medium text-muted-foreground tabular-nums mb-1.5">
                                                    0{i + 1} · Capability
                                                </p>
                                                <h3 className="font-sans text-xl font-bold tracking-tight text-primary">
                                                    {feature}
                                                </h3>
                                            </div>
                                            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                                                Dedicated guidance and precise handling of {feature.toLowerCase()} tailored to your goals.
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {service.faq && service.faq.length > 0 && (
                            <div className="pt-4 border-t border-border/70">
                                <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                                    02 · Service questions
                                </p>
                                <h2 className="font-serif text-3xl font-bold text-primary mb-8">
                                    Frequently asked questions
                                </h2>
                                <Accordion
                                    type="single"
                                    collapsible
                                    className="w-full divide-y divide-border/80 border-t border-b border-border/80"
                                >
                                    {service.faq.map((item, i) => (
                                        <AccordionItem key={i} value={`service-faq-${i}`} className="border-none">
                                            <AccordionTrigger className="text-left font-medium text-primary hover:no-underline py-5 text-sm sm:text-base cursor-pointer">
                                                {item.q}
                                            </AccordionTrigger>
                                            <AccordionContent className="text-muted-foreground pb-5 text-sm leading-relaxed">
                                                {item.a}
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-4">
                        <div className="sticky top-28 space-y-6">
                            {service.benefits && service.benefits.length > 0 && (
                                <div className="relative overflow-hidden p-7 rounded-2xl bg-[#021624] text-white border border-white/10">
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                                    >
                                        <div className="absolute -bottom-16 -right-12 w-56 h-40 rounded-full bg-accent/30 blur-2xl" />
                                        <svg className="absolute inset-0 w-full h-full opacity-50">
                                            <defs>
                                                <pattern
                                                    id="benefitsHalftone"
                                                    width="5"
                                                    height="5"
                                                    patternUnits="userSpaceOnUse"
                                                >
                                                    <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                                </pattern>
                                            </defs>
                                            <rect width="100%" height="100%" fill="url(#benefitsHalftone)" />
                                        </svg>
                                    </div>

                                    <div className="relative z-10">
                                        <div className="pb-4 border-b border-white/15 mb-5">
                                            <p className="text-xs font-medium text-secondary mb-1">
                                                Included support
                                            </p>
                                            <h3 className="font-sans text-2xl font-bold text-white">
                                                Key benefits
                                            </h3>
                                        </div>
                                        <ul className="space-y-3.5">
                                            {service.benefits.map((benefit, i) => (
                                                <li key={i} className="flex items-start gap-2.5 text-sm text-white/90">
                                                    <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                                                    <span>{benefit}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <button
                                            type="button"
                                            onClick={() => setIsBookingOpen(true)}
                                            className="mt-7 w-fit px-4 py-2 bg-white text-primary text-xs font-semibold rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                                        >
                                            Book consultation
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="p-7 rounded-2xl border border-border/70 bg-surface space-y-5">
                                <div className="pb-4 border-b border-border/70">
                                    <p className="text-xs font-medium text-muted-foreground mb-1">
                                        Direct advisory desk
                                    </p>
                                    <h3 className="font-sans text-xl font-bold text-primary">
                                        Need advisor guidance?
                                    </h3>
                                </div>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    Our Enrolled Agents and licensed insurance specialists are ready to assist you.
                                </p>
                                <div className="space-y-3 text-sm text-foreground">
                                    <div className="flex items-center gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-background border border-border/70 flex items-center justify-center text-primary shrink-0">
                                            <Phone className="w-4 h-4" />
                                        </span>
                                        <span className="tabular-nums">(305) 555-0123 · (305) 336-4390</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-background border border-border/70 flex items-center justify-center text-primary shrink-0">
                                            <Mail className="w-4 h-4" />
                                        </span>
                                        <span className="truncate">contact@pneumafinancial.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA flowing seamlessly into Footer */}
            <section className="pt-4 bg-background">
                <div className="relative overflow-hidden bg-[#021624] text-white rounded-t-3xl pt-16 md:pt-20">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                    >
                        <div className="absolute -top-28 -left-24 w-[480px] h-[300px] rounded-full bg-accent/30 blur-3xl" />
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/15 to-transparent" />
                        <svg className="absolute inset-0 w-full h-full opacity-55">
                            <defs>
                                <pattern
                                    id="serviceCtaHalftone"
                                    width="5"
                                    height="5"
                                    patternUnits="userSpaceOnUse"
                                >
                                    <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#serviceCtaHalftone)" />
                        </svg>
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="pb-16 md:pb-20 border-b border-white/10 grid md:grid-cols-12 gap-8 items-end">
                            <div className="md:col-span-7 space-y-4">
                                <p className="text-xs font-medium tracking-wide text-secondary">
                                    Next step · {service.title}
                                </p>
                                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-[1.1] tracking-tight text-balance">
                                    Ready to move forward with clarity?
                                </h2>
                                <p className="text-base text-white/75 max-w-xl leading-relaxed">
                                    Let&apos;s discuss how our {service.title.toLowerCase()} service can be tailored to your household or business goals.
                                </p>
                            </div>
                            <div className="md:col-span-5 md:flex md:justify-end">
                                <button
                                    type="button"
                                    onClick={() => setIsBookingOpen(true)}
                                    className="w-fit px-6 py-3 bg-white text-primary rounded-lg font-semibold text-sm hover:bg-secondary transition-colors inline-flex items-center gap-2 cursor-pointer"
                                >
                                    Schedule a free consultation
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
        </div>
    );
}

