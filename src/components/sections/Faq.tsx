import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "How long should I wait for my tax refund?",
        answer: "Most refunds arrive within 3 weeks (21 days) if you e-file with direct deposit. Paper returns or returns requiring additional review can take 6–8 weeks or longer.",
    },
    {
        question: "What types of insurance do you provide?",
        answer: "We offer Life Insurance with Living Benefits, Hospital Benefits, coverage options for pre-existing health conditions, Obamacare (ACA) Health Insurance, and Retirement Investments.",
    },
    {
        question: "What documents do I need for my tax appointment?",
        answer: "Bring personal identification, income forms (W-2s, 1099s), deduction and credit records, direct-deposit banking details, and your previous year's tax return.",
    },
    {
        question: "Does my age matter when getting health insurance?",
        answer: "Health coverage is vital at every stage of life. The right plan depends on your age, household size, health needs, and budget — our advisors compare options with you directly.",
    },
    {
        question: "Can you represent me if I receive an IRS notice?",
        answer: "Yes. As IRS Enrolled Agents, we provide full audit defense, penalty abatement requests, and direct representation before the IRS.",
    },
];

type FAQProps = {
    onConsultClick?: (state: boolean) => void;
};

export default function FAQ({ onConsultClick }: FAQProps) {
    return (
        <section id="faq" className="py-16 md:py-24 bg-background border-t border-border/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    {/* Left Intro */}
                    <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
                        <p className="text-xs font-medium tracking-wide text-muted-foreground">
                            10 · A few things to know
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                            Questions, answered.
                        </h2>
                        <p className="text-base text-muted-foreground leading-relaxed">
                            Still have something specific on your mind about your tax return, business entity, or policy? Let&apos;s talk it through.
                        </p>
                        <div className="pt-2">
                            <button
                                type="button"
                                onClick={() => onConsultClick?.(true)}
                                className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                            >
                                Request a Consultation
                            </button>
                        </div>
                    </div>

                    {/* Right Hairline-Divided Accordion */}
                    <div className="lg:col-span-7">
                        <Accordion type="single" collapsible className="w-full divide-y divide-border/80 border-t border-b border-border/80">
                            {faqs.map((faq, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="border-none"
                                >
                                    <AccordionTrigger className="text-left font-medium text-primary hover:no-underline py-5 text-sm sm:text-base cursor-pointer">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground pb-5 text-sm leading-relaxed">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
}