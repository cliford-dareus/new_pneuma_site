import backgroundImage from "@assets/images/img.png";
import heroImage from "@/assets/images/img_2.png";
import {Button} from "@/components/ui/button";
import {motion} from "framer-motion";
import {ArrowRight} from "lucide-react";

export default function Hero({ isScheduleClick }: {isScheduleClick: (state: boolean) => void}) {
    return (
        <div className="relative w-full min-h-[90vh] flex items-center bg-background">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={backgroundImage}
                    alt="Modern Office"
                    className="w-full h-full object-cover"
                />
                <div
                    className="absolute inset-0 bg-linear-to-r from-background/95 via-background/80 to-background/20"/>
            </div>

            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10 ">
                <motion.div
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.6}}
                    className="space-y-6"
                >
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 text-secondary-foreground text-sm font-medium mb-6 border border-secondary">
                    <span className="relative flex h-2 w-2">
                      <span
                          className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                        Now accepting new clients for {new Date().getFullYear()} Tax Season
                    </div>

                          <h1 className="text-5xl md:text-7xl font-bold font-serif leading-tight text-foreground mb-6">
                            Secure Your <span className="text-primary italic">Future</span>,<br />
                            Protect Your <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-cyan-400 italic">Assets</span>.
                          </h1>
                    <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                        Expert tax preparation, comprehensive insurance solutions, and business consulting tailored to
                        your financial success.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 pt-4">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-base">
                            Explore Our Services
                            <ArrowRight />
                        </Button>
                        <Button
                            size="lg" variant="outline"
                            onClick={() => isScheduleClick(true)}
                            className="border-primary/20 hover:bg-primary/5 text-primary h-12 px-8 text-base">
                            Schedule a Call
                        </Button>
                    </div>

                    <div className="flex items-center gap-8 pt-8 opacity-80">
                        <div>
                            <p className="text-3xl font-bold text-primary">{ new Date().getFullYear() - 2005 }+</p>
                            <p className="text-sm text-muted-foreground">Years Experience</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-primary">100%</p>
                            <p className="text-sm text-muted-foreground">Accuracy Guaranteed</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-primary">1k+</p>
                            <p className="text-sm text-muted-foreground">5-Star Reviews</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{opacity: 0, scale: 0.95}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{duration: 0.8, delay: 0.2}}
                    className="relative"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50">
                        <img
                            src={heroImage}
                            alt="Financial Team"
                            className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                        />
                    </div>

                    {/* Floating Badge */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl border border-border max-w-xs hidden md:block">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-green-100 p-2 rounded-full text-green-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                          d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <p className="font-bold text-foreground">Audit Protection</p>
                        </div>
                        <p className="text-sm text-muted-foreground">We expertly represent and defend the accuracy of
                            your tax return.</p>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -top-10 -right-6 bg-white p-6 rounded-lg shadow-xl border border-border max-w-xs hidden md:block">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-green-100 p-2 rounded-full text-green-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                          d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <p className="font-bold text-foreground">Certified Tax Expert</p>
                        </div>
                        <p className="text-sm text-muted-foreground">Rigorous multi-level checks guarantee accurate, error-free tax returns.</p>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};