import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {FileText, ShieldCheck, Briefcase, Globe, ArrowRight, PlaneIcon} from "lucide-react";
import {motion} from "framer-motion";
import {Button} from "@/components/ui/button.tsx";
import {Link} from "@tanstack/react-router";

// eslint-disable-next-line react-refresh/only-export-components
export const SERVICES = [
    {
        id: "Tax-Preparation",
        icon: FileText,
        category: "tax",
        title: "Tax Preparation",
        description: "Accurate, timely, and compliant tax filing for individuals and corporations. Maximize your returns with our expert strategies.",
        long_desc: "we offer a comprehensive range of services for tax professionals. This includes tax preparation training provided through Doctor Tax School, professional consultation, audit defense, representation before the IRS, access to professional tax software, and extensive professional and technical support.",
        services: [
            "Individual & Business",
            "IRS Audit Defense",
            "Debt Settlement"
        ],
        features: ['W-2 & 1099 Filing', 'Self-Employed Expertise', 'State & Federal Compliance', 'IRS Representation', 'Tax Debt Relief', 'Compliance Audits'],
        benefits: [
            'Significant reduction in effective tax rates',
            'Legal protection of global assets',
            'Seamless integration with estate planning'
        ],
        faq: [
            {
                q: "When is the best time to start tax planning?",
                a: "Ideally, planning should happen throughout the year, but the best time to start is immediately after the previous filing season."
            },
            {
                q: "Do you handle international assets?",
                a: "Yes, we specialize in cross-border tax compliance and offshore asset protection."
            }
        ]
    },
    {
        id: "Comprehensive-Insurance",
        icon: ShieldCheck,
        category: "Insurance",
        title: "Comprehensive Insurance",
        description: "From life and health to property and casualty, we find the perfect coverage policies to protect what matters most.",
        long_desc: "we believe in providing peace of mind to our clients, ensuring they have access to the best health and life insurance coverage tailored to their unique needs. Trust us to navigate the complexities of insurance, allowing you to relax knowing that an insurance expert is taking excellent care of you. ",
        services: [
            "Life with Living Benefits",
            "Obamacare Health",
            "Retirement Planning"
        ],
        features: ['Term & Whole Life', 'Group Health Plans', 'Disability Coverage'],
        benefits: [
            'Guaranteed financial security for heirs',
            'Access to top-tier private healthcare networks',
            'Replacement income during disability'
        ],
        faq: [
            { q: "Is whole life better than term life?", a: "It depends on your wealth strategy. Whole life offers an investment component, while term is more cost-effective for pure protection." }
        ]
    },
    {
        id: "Business-Consulting",
        icon: Briefcase,
        category: "",
        title: "Business Consulting",
        description: "Strategic financial planning, entity formation, and growth consulting to take your business to the next level.",
        long_desc: "We specialize in providing tailored services for small business owners. From accurately filing your business tax returns to assisting with the necessary paperwork for incorporating your business with the State, we are dedicated to ensuring compliance and maximizing potential tax savings.",
        services: [
            "Incorporation",
            "Payroll Services",
            "Tax Planning"
        ]
    },
    {
        id: "Immigration",
        icon: PlaneIcon,
        category: "",
        title: "Immigration",
        description: "We provide document translation and immigration assistance to help you navigate the complexities of the US economy.",
        long_desc: "Our immigration preparation and help service is dedicated to guiding individuals and families through the intricate process of immigration. Whether you are seeking to move to a new country for work, study, reunification with family, or other reasons, our experienced team is committed to offering comprehensive support at every stage.",
        services: [
            "Document Translation",
            "Immigration Assistance",

        ], features: ['Immigration Assistance', 'Document Translation', 'Immigration Consultation', "Document Notary"],
        benefits: [
            "Expert guidance for employment-based immigration",
            "Help with naturalization and citizenship procedures",
            "Assistance with family-sponsored immigration processes "
        ], faq: [
            { q: "What is the difference between a visa and a permanent residence permit?", a: "A visa is a temporary permit issued by the government to allow you to enter a country. A permanent residence permit is a document issued by the government to allow you to stay in a country for a specific period of time." }
        ]
    }
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold font-serif text-primary mb-4">Our Expertise</h2>
                    <p className="text-lg text-muted-foreground">
                        We offer a holistic approach to financial health, combining tax expertise with robust insurance
                        protection.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.slice(0, 3).map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{opacity: 0, y: 20}}
                            whileInView={{opacity: 1, y: 0}}
                            transition={{delay: index * 0.1, duration: 0.5}}
                            viewport={{once: true}}
                        >
                            <Card
                                className="h-full border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                                <CardHeader>
                                    <div
                                        className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                        <service.icon
                                            className="h-6 w-6 text-white group-hover:text-primary-foreground transition-colors"/>
                                    </div>
                                    <CardTitle className="font-serif text-xl">{service.title}</CardTitle>
                                    <CardDescription className="text-base leading-relaxed">
                                        {service.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 mb-6">
                                        {service.services.map((feature, i) => (
                                            <li key={i} className="flex items-center text-sm text-muted-foreground">
                                                <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"/>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button variant="link"
                                            className="p-0 text-primary font-semibold hover:text-secondary group-hover:translate-x-1 transition-transform">
                                        <Link className="w-full flex gap-2 items-center" to="/services/$serviceId"
                                              params={{serviceId: service.title.toLowerCase().replaceAll(" ", "-")}}>
                                            Learn More <ArrowRight className="ml-2 h-4 w-4"/>
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 grid md:grid-cols-2 gap-8 items-center bg-primary/5 rounded-2xl p-8 md:p-12">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Globe className="h-8 w-8 text-secondary"/>
                            <h3 className="text-2xl font-serif font-bold text-primary">Immigration & Translation</h3>
                        </div>
                        <p className="text-muted-foreground mb-6">
                            Our company document translation service ensures precise and culturally relevant
                            translations, empowering businesses to communicate effectively. We also guide families
                            through immigration processes.
                        </p>
                        <Button className="bg-primary text-white">Contact Specialist</Button>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-border/50">
                        <h4 className="font-bold text-primary mb-2">Why Choose Us?</h4>
                        <ul className="space-y-3">
                            <li className="flex gap-3">
                                <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600"><ArrowRight
                                    className="h-3 w-3"/></div>
                                <span
                                    className="text-sm text-muted-foreground">Family-owned agency with personal touch</span>
                            </li>
                            <li className="flex gap-3">
                                <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600"><ArrowRight
                                    className="h-3 w-3"/></div>
                                <span
                                    className="text-sm text-muted-foreground">Enrolled Agents & Certified Tax Experts</span>
                            </li>
                            <li className="flex gap-3">
                                <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600"><ArrowRight
                                    className="h-3 w-3"/></div>
                                <span
                                    className="text-sm text-muted-foreground">Year-round support, not just tax season</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}