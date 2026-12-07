import {motion} from "framer-motion";
import {LucideMapPin, LucideSparkles, LucideUsers} from "lucide-react";

function CareerTop() {
    return (
        <>
            {/* Hero */}
            <div className="relative py-24 bg-primary overflow-hidden text-primary-foreground">
                {/*<div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">*/}
                {/*    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>*/}
                {/*    <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-slate-400 rounded-full blur-3xl"></div>*/}
                {/*</div>*/}

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{opacity: 0, y: 20}}
                        animate={{opacity: 1, y: 0}}
                        className="max-w-3xl"
                    >
                        <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-8">
                            The Next <span
                            className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-cyan-400 italic">Chapter</span> in
                            Your <span
                            className="text-transparent italic bg-clip-text bg-gradient-to-r from-secondary to-cyan-400">Excellence</span>.
                        </h1>
                        <p className="text-xl text-primary-foreground/80 leading-relaxed">
                            We provide complete solutions for tax professionals, including IRS representation, audit
                            defense, expert consulting, tax preparation training through Doctor Tax School, professional
                            tax software, and ongoing technical support.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Why Join Us */}
            <div className="py-24 max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100">
                        <div className="w-14 h-14 bg-green-100 text-accent rounded-2xl flex items-center justify-center mb-6">
                            <LucideSparkles className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">AI-Augmented Practice</h3>
                        <p className="text-slate-600 leading-relaxed">
                            Gain access to our cutting-edge tools to streamline your tax preparation process
                        </p>
                    </div>
                    <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100">
                        <div className="w-14 h-14 bg-green-100 text-accent rounded-2xl flex items-center justify-center mb-6">
                            <LucideUsers className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Elite Mentorship</h3>
                        <p className="text-slate-600 leading-relaxed">
                            Gain insights from industry experts to tackle complex tax scenarios </p>
                    </div>
                    <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100">
                        <div className="w-14 h-14 bg-green-100 text-accent rounded-2xl flex items-center justify-center mb-6">
                            <LucideMapPin className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Global Impact</h3>
                        <p className="text-slate-600 leading-relaxed">
                            Sharpen your skills with our renowned Doctor Tax School program.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default CareerTop;