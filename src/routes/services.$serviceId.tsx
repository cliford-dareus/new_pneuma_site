import { createFileRoute } from '@tanstack/react-router'
import { SERVICES } from "@/components/sections/Services.tsx";
import { Button } from "@/components/ui/button.tsx";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card.tsx";
import { motion, useAnimate } from "framer-motion";
import { Check } from "lucide-react";
import { Modal } from '@/components/layout/Modal';

export const Route = createFileRoute('/services/$serviceId')({
    loader: async ({ params: { serviceId } }) => SERVICES.find(service => service.id.toLowerCase() === serviceId),
    component: RouteComponent,
})

function RouteComponent() {
    const service = Route.useLoaderData();
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    const [scope, animate] = useAnimate();

    useEffect(() => {
        const playAnimations = async () => {
            // Animate the div to the right, then left, then back to the center
            await animate(scope.current, { x: 100, y: -100, scale: 5 }, { duration: 1 }); // First animation
            await animate(scope.current, { x: -100 }, { duration: 0.5 }); // Second animation (waits for the first)
            await animate(scope.current, { x: 0, y: 0, scale: 1 }, { duration: 0.5 });   // Third animation (waits for the second)
        };

        playAnimations();
    }, [service?.id, animate, scope]); // Empty dependency array ensures it runs once on mount

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [service?.id]);

    return (
        <div>
            <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
                {/* Abstract Shapes */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform origin-top-right" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                        >
                            {/*<h2 className="text-secondary font-semibold tracking-wide uppercase text-sm">{service?.title}</h2>*/}
                            <h3 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                                {service?.description.split(".")[0]}.
                            </h3>
                            <p className="text-primary-foreground/80 text-lg leading-relaxed">
                                {service?.long_desc}
                            </p>
                            <div className="pt-6">
                                <Button className="bg-white text-primary hover:bg-white/90 h-12 px-8 font-semibold">
                                    Meet Our Team
                                </Button>
                            </div>
                        </motion.div>

                        <div className="hidden lg:flex justify-center">
                            <div className="w-64 h-64 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[3rem] flex items-center justify-center text-9xl shadow-inner animate-pulse-slow overflow-hidden">
                                <div ref={scope}>
                                    {service?.icon && <service.icon className="h-20 w-20 text-secondary group-hover:text-primary-foreground" />}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <div className="py-24 max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-12">Core Features & Capabilities</h2>
                        <div className="grid sm:grid-cols-2 gap-8">
                            {service?.features?.map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                >
                                    <Card key={i}
                                        className="rounded-2xl border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                                        <CardHeader>
                                            <div
                                                className="h-10 w-10 font-bold rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                0{i + 1}
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <h4 className="text-lg font-bold text-slate-900 mb-2">{feature}</h4>
                                            <p className="text-sm text-slate-600 leading-relaxed">
                                                Advanced support and strategic implementation
                                                of {feature.toLowerCase()} for
                                                maximum efficiency and security.
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-20">
                            <h2 className="text-3xl font-bold text-slate-900 mb-12">Frequently Asked Questions</h2>
                            <div className="space-y-6">
                                {service?.faq?.map((item, i) => (
                                    <details key={i}
                                        className="group p-6 rounded-2xl bg-white border border-slate-200 cursor-pointer">
                                        <summary
                                            className="list-none flex justify-between items-center font-bold text-slate-900">
                                            {item.q}
                                            <span
                                                className="text-primary group-open:rotate-180 transition-transform">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path
                                                    strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                    d="M19 9l-7 7-7-7"></path></svg>
                                            </span>
                                        </summary>
                                        <p className="mt-4 text-slate-600 leading-relaxed">
                                            {item.a}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="sticky top-32 space-y-8">
                            <div
                                className="p-8 rounded-3xl bg-accent text-white shadow-2xl shadow-indigo-600/20 relative">
                                <div className="absolute top-0 right-0 w-full h-full bg-white/5 " />
                                <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
                                <ul className="space-y-4">
                                    {service?.benefits?.map((benefit, i) => (
                                        <li key={i} className="flex items-start gap-4">
                                            <div className="mt-1 bg-white/20 p-1 rounded-full">
                                                <Check size={18} />
                                            </div>
                                            <span className="font-medium">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 rounded-3xl border border-slate-200 bg-white">
                                <h3 className="text-xl font-bold text-slate-900 mb-6">Need expert help?</h3>
                                <p className="text-slate-600 text-sm mb-8 leading-relaxed">
                                    Our team
                                    of {service?.category === 'Tax' ? 'CPAs and Tax Lawyers' : 'Insurance Risk Managers'} is
                                    ready to assist you.
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 text-sm text-slate-700">
                                        <div
                                            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">📞
                                        </div>
                                        <span>(800) 555-ELITE</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-slate-700">
                                        <div
                                            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">📧
                                        </div>
                                        <span>advisor@elite-ls.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom CTA */}
            <div className="bg-primary/4 py-24">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">Ready to secure your future?</h2>
                    <p className="text-lg text-slate-600 mb-10">
                        Let's discuss how our {service?.title} can be tailored to your specific goals and risk
                        tolerance.
                    </p>
                    <button
                        onClick={() => setIsBookingOpen(true)}
                        className="px-10 py-5 bg-accent text-white rounded-2xl font-bold text-lg hover:bg-primary transition-all shadow-xl shadow-indigo-600/30">
                        Schedule a Free Consultation
                    </button>
                </div>
            </div>
            
            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
        </div>
    )
}
