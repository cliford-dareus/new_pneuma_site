import { MapPin, Sparkles, Users } from "lucide-react";

function CareerTop() {
    const pillars = [
        {
            icon: Sparkles,
            title: "Modern Tax Practice",
            description: "Gain access to streamlined professional tax software and ongoing technical support.",
        },
        {
            icon: Users,
            title: "Direct Mentorship",
            description: "Collaborate with Enrolled Agents and senior specialists to solve complex client scenarios.",
        },
        {
            icon: MapPin,
            title: "Doctor Tax School",
            description: "Sharpen your preparation and representation skills through our dedicated training program.",
        },
    ];

    return (
        <>
            {/* Hero */}
            <section className="pt-6 pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary text-primary-foreground rounded-3xl p-8 sm:p-12 lg:p-16">
                        <p className="text-xs font-medium tracking-wide text-secondary mb-4">
                            Careers &amp; Doctor Tax School
                        </p>
                        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance max-w-3xl mb-6">
                            The next chapter in your{" "}
                            <span className="italic font-normal text-secondary">practice</span>.
                        </h1>
                        <p className="text-base sm:text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                            We support tax professionals and advisors with IRS representation training, audit defense collaboration, Doctor Tax School education, professional tax software, and responsive technical guidance.
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Join Us */}
            <section className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-6">
                        {pillars.map((pillar) => (
                            <div
                                key={pillar.title}
                                className="p-7 rounded-2xl bg-surface border border-border/70"
                            >
                                <div className="w-11 h-11 bg-background border border-border/70 text-primary rounded-xl flex items-center justify-center mb-5">
                                    <pillar.icon className="w-5 h-5" />
                                </div>
                                <h3 className="font-serif text-xl font-bold text-primary mb-2">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default CareerTop;