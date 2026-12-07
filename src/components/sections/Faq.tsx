import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "How long should I wait for my tax refund?",
        answer: "Most refunds arrive within 3 weeks (21 days) if you e-filed. For paper returns or those requiring additional review, it may take 6-8 weeks or longer.",
    },
    {
        question: "What types of insurance do you provide?",
        answer: "We offer Life Insurance with Living Benefits, Hospital Benefits, coverage for all health conditions, Obamacare Health Insurance, and Retirement Investments.",
    },
    {
        question: "What documents do I need for my tax refund?",
        answer: "You'll need personal identification, income documents (W2s, 1099s), deduction and credit information, banking details for direct deposit, and your previous year's tax return.",
    },
    {
        question: "Does my age matter when getting health insurance?",
        answer: "Regardless of age, health insurance is vital for financial protection. The best coverage varies based on your age, health status, and financial situation, and we help you find the optimal fit.",
    },
];

export default function FAQ() {
    return (
        <section id="faq" className="py-24 bg-white">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="text-center mb-16">
                    {/*<h2 className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">FAQ</h2>*/}
                    <h3 className="text-4xl font-serif font-bold text-primary mb-4">Most Asked Questions</h3>
                    <p className="text-muted-foreground text-lg">
                        Find quick answers to common questions about our tax and insurance services.
                    </p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}
                                       className="border rounded-xl px-6 bg-muted/20 border-border/50">
                            <AccordionTrigger className="text-left font-bold text-primary hover:no-underline py-6">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}