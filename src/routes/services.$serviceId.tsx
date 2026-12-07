import { createFileRoute, Link } from '@tanstack/react-router'
import { SERVICES } from "@/components/sections/Services.tsx";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import { Modal } from '@/components/layout/Modal';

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
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-full"
                >
                    Back to home
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-background text-foreground font-sans">
            {/* Hero */}
            <section className="pt-6 pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary text-primary-foreground rounded-3xl p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-8 space-y-5">
                            <p className="text-xs font-medium tracking-wide text-secondary">
                                Service overview · {service.title}
                            </p>
                            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight text-balance">
                                {service.description.split(".")[0]}.
                            </h1>
                            <p className="text-base sm:text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                                {service.long_desc}
                            </p>
                            <div className="pt-3 flex flex-wrap gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsBookingOpen(true)}
                                    className="px-6 py-3 bg-white text-primary text-sm font-semibold rounded-full hover:bg-secondary hover:text-primary transition-colors inline-flex items-center gap-2 cursor-pointer"
                                >
                                    Request a Consultation
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                                <Link
                                    to="/about"
                                    className="px-6 py-3 bg-white/10 text-white text-sm font-medium rounded-full hover:bg-white/20 transition-colors"
                                >
                                    Meet our team
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-4 hidden lg:flex justify-center">
                            <div className="w-48 h-48 rounded-3xl bg-white/10 border border-white/15 flex items-center justify-center">
                                {service.icon && <service.icon className="h-16 w-16 text-secondary" />}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8 space-y-16">
                        <div>
                            <h2 className="font-serif text-3xl font-bold text-primary mb-8">
                                Core features &amp; capabilities
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-5">
                                {service.features?.map((feature, i) => (
                                    <div
                                        key={i}
                                        className="p-6 rounded-2xl bg-surface border border-border/70"
                                    >
                                        <span className="inline-flex h-8 w-8 rounded-lg bg-background border border-border/70 items-center justify-center text-xs font-bold text-primary tabular-nums mb-4">
                                            0{i + 1}
                                        </span>
                                        <h3 className="font-serif text-lg font-bold text-primary mb-2">
                                            {feature}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            Dedicated guidance and precise handling of {feature.toLowerCase()} tailored to your goals.
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {service.faq && service.faq.length > 0 && (
                            <div>
                                <h2 className="font-serif text-3xl font-bold text-primary mb-8">
                                    Frequently asked questions
                                </h2>
                                <div className="space-y-4">
                                    {service.faq.map((item, i) => (
                                        <details
                                            key={i}
                                            className="group p-6 rounded-2xl bg-surface border border-border/70 cursor-pointer"
                                        >
                                            <summary className="list-none flex justify-between items-center font-semibold text-primary">
                                                {item.q}
                                                <span className="text-primary group-open:rotate-180 transition-transform ml-4">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </span>
                                            </summary>
                                            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                                                {item.a}
                                            </p>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-4">
                        <div className="sticky top-28 space-y-6">
                            {service.benefits && service.benefits.length > 0 && (
                                <div className="p-7 rounded-2xl bg-primary text-primary-foreground">
                                    <h3 className="font-serif text-2xl font-bold text-white mb-5">Key benefits</h3>
                                    <ul className="space-y-4">
                                        {service.benefits.map((benefit, i) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-primary-foreground/90">
                                                <span className="mt-0.5 w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                                    <Check className="w-3.5 h-3.5 text-secondary" />
                                                </span>
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="p-7 rounded-2xl border border-border/80 bg-surface space-y-5">
                                <h3 className="font-serif text-xl font-bold text-primary">Need advisor guidance?</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    Our Enrolled Agents and licensed insurance specialists are ready to assist you.
                                </p>
                                <div className="space-y-3 text-sm text-foreground">
                                    <div className="flex items-center gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-background border border-border/70 flex items-center justify-center text-primary">
                                            <Phone className="w-4 h-4" />
                                        </span>
                                        <span className="tabular-nums">(305) 555-0123</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="w-8 h-8 rounded-lg bg-background border border-border/70 flex items-center justify-center text-primary">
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

            {/* Bottom CTA */}
            <section className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-surface border border-border/70 rounded-3xl p-8 sm:p-12 text-center">
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
                            Ready to move forward with clarity?
                        </h2>
                        <p className="text-base text-muted-foreground max-w-xl mx-auto mb-8">
                            Let&apos;s discuss how our {service.title.toLowerCase()} service can be tailored to your goals.
                        </p>
                        <button
                            type="button"
                            onClick={() => setIsBookingOpen(true)}
                            className="px-7 py-3.5 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:bg-primary/90 transition-colors cursor-pointer"
                        >
                            Schedule a free consultation
                        </button>
                    </div>
                </div>
            </section>

            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
        </div>
    );
}
