import { createFileRoute } from '@tanstack/react-router';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import teamImage from "@assets/images/img_1.png";
import { Shield, Target, Users, Award } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute('/about')({
    component: About,
})

export default function About() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <Navbar isScrolled={isScrolled} />
            <main>
                {/* Hero Section */}
                <section className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <div className="container mx-auto px-4 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-3xl"
                        >
                            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Our Legacy of <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-cyan-400 italic">Trust</span></h1>
                            <p className="text-xl text-primary-foreground/80 leading-relaxed">
                                Founded on the principles of integrity and excellence, Pneuma Financial has been the cornerstone of financial security for thousands of families and businesses for over two decades.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Story Section */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <img
                                    src={teamImage}
                                    alt="Our Team"
                                    className="rounded-2xl shadow-2xl border border-border/50"
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="space-y-6"
                            >
                                <h2 className="text-4xl font-serif font-bold text-primary">A Client-First Philosophy</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    At Pneuma Financial, we believe that financial planning is more than just numbers—it's about people. Our journey started in 2005 with a simple mission: to provide sophisticated tax and insurance strategies that were once only available to large corporations.
                                </p>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    Today, we continue that tradition by combining cutting-edge technology with the personalized touch of a boutique firm. Every client is a partner, and every strategy is crafted with your specific future in mind.
                                </p>
                                <div className="grid grid-cols-2 gap-8 pt-6">
                                    <div>
                                        <p className="text-4xl font-serif font-bold text-accent">{new Date().getFullYear() - 2005}+</p>
                                        <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Years Experience</p>
                                    </div>
                                    <div>
                                        <p className="text-4xl font-serif font-bold text-accent">1k+</p>
                                        <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Clients Served</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="py-24 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-serif font-bold text-primary">The Pneuma Values</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                { icon: Shield, title: "Integrity", desc: "Honesty in every interaction and transparency in every strategy." },
                                { icon: Target, title: "Precision", desc: "Meticulous attention to detail in tax prep and policy selection." },
                                { icon: Users, title: "Partnership", desc: "We grow when you grow. Your success is our primary metric." },
                                { icon: Award, title: "Excellence", desc: "Setting the industry standard for financial professional services." }
                            ].map((value, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="bg-background p-8 rounded-xl shadow-sm border border-border/50 text-center group hover:shadow-md transition-shadow"
                                >
                                    <div className="inline-flex p-3 bg-primary/5 rounded-full mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                        <value.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
