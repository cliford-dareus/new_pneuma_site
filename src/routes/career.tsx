import { createFileRoute } from '@tanstack/react-router'
import CareerTop from "@/components/sections/Career.tsx";
import Navbar from "@/components/layout/Navbar.tsx";
import Footer from "@/components/layout/Footer.tsx";
import { useState } from "react";
import { Modal } from "@/components/layout/Modal.tsx";

export const Route = createFileRoute('/career')({
    component: CareerPage,
})

// interface CareerPageProps {
//     onApply: () => void;
// }

export default function CareerPage() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <>
            <Navbar isConsultNowClick={setIsBookingOpen} />
            <div className="bg-white min-h-screen">
                <CareerTop />

                {/* Professional Development Section */}
                <div className="py-24">
                    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <img src="https://picsum.photos/seed/office/800/800" className="rounded-[3rem] shadow-2xl" alt="Professional Development" />
                            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl max-w-xs hidden lg:block">
                                <div className="text-3xl mb-4">🎓</div>
                                <h4 className="font-bold text-slate-900 mb-2">Learning Allowance</h4>
                                <p className="text-sm text-slate-600 leading-relaxed">We cover the costs of CPA renewals, advanced certifications, and international conferences.</p>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">We Invest in the <span className="text-accent">Professionals</span> Who Invest in Our Clients.</h2>
                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center shrink-0 text-accent font-bold text-xl">01</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-2 text-xl">Flexible Work Culture</h4>
                                        <p className="text-slate-600 leading-relaxed">Whether you work best in a high-rise office or your own home sanctuary, we provide the infrastructure to excel anywhere in the world.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center shrink-0 text-accent font-bold text-xl">02</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-2 text-xl">Health & Longevity</h4>
                                        <p className="text-slate-600 leading-relaxed">Premium health insurance is just the start. We provide wellness stipends, mental health support, and generous sabbatical programs.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center shrink-0 text-accent font-bold text-xl">03</div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-2 text-xl">Equity & Ownership</h4>
                                        <p className="text-slate-600 leading-relaxed">We believe in shared success. Senior partners and long-term associates participate in the firm's growth through meaningful equity programs.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-primary py-32 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-600/10 blur-3xl rounded-full"></div>
                    <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                        <h2 className="text-5xl font-bold text-white mb-8">Not finding the right role?</h2>
                        <p className="text-xl text-slate-400 mb-12">
                            Exceptional talent shouldn't wait for a job posting. Send us your portfolio or CV, and let's discuss how your expertise fits into the Elite Ledger & Shield vision.
                        </p>
                        <button
                            // onClick={onApply}
                            className="px-12 py-5 bg-accent text-white cursor-pointer rounded-2xl font-bold hover:bg-primary transition-all shadow-xl shadow-accent/40"
                        >
                            Send a General Inquiry
                        </button>
                    </div>
                </div>
            </div>
            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
            <Footer />
        </>
    );
};
