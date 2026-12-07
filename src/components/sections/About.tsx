import {Button} from "@/components/ui/button";

interface AboutSectionProps {
    isContactSpecialistClick: (state: boolean) => void
}

export default function About({isContactSpecialistClick}: AboutSectionProps) {
    return (
        <section id="about" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
            {/* Abstract Shapes */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform origin-top-right"/>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <h2 className="text-secondary font-semibold tracking-wide uppercase text-sm">About Pneuma
                            Financial</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                            A Family-Owned Agency Dedicated to Your <span
                            className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-cyan-400 italic">Growth</span>.
                        </h3>
                        <p className="text-primary-foreground/80 text-lg leading-relaxed">
                            We are an independent agency with the objective to exceed the expectation of our clients
                            through excellent services. Owned by an Enrolled Agent and insurance professional, we bring
                            decades of combined experience to every consultation.
                        </p>
                        <p className="text-primary-foreground/80 text-lg leading-relaxed">
                            Whether you need "Doctor Tax" for your returns or "Pneuma Financial" for your insurance, we
                            are your trusted partner in navigating the financial landscape.
                        </p>
                        <div className="pt-6">
                            <Button
                                className="bg-white text-primary hover:bg-white/90 h-12 px-8 font-semibold"
                                onClick={() => isContactSpecialistClick(true)}
                            >
                                connect With Our Team
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
                            <h4 className="text-4xl font-bold text-secondary mb-2">2005</h4>
                            <p className="text-sm opacity-80">Company Founded</p>
                        </div>
                        <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
                            <h4 className="text-4xl font-bold text-secondary mb-2">10k+</h4>
                            <p className="text-sm opacity-80">Customers Served</p>
                        </div>
                        <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
                            <h4 className="text-4xl font-bold text-secondary mb-2">2k+</h4>
                            <p className="text-sm opacity-80">Google Reviews</p>
                        </div>
                        <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
                            <h4 className="text-4xl font-bold text-secondary mb-2">100%</h4>
                            <p className="text-sm opacity-80">Satisfaction</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
