import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
    {
        quote: "Pneuma Financials transformed how I manage my business taxes. Their proactive approach saved me thousands this year alone.",
        author: "Sarah Jenkins",
        role: "CEO, TechStart Inc."
    },
    {
        quote: "Finding the right insurance felt impossible until I spoke with the team at Pneuma. They explained everything clearly and got me better coverage for less.",
        author: "Michael Ross",
        role: "Homeowner"
    },
    {
        quote: "Professional, reliable, and incredibly knowledgeable. I've trusted them with both my personal and business finances for over a decade.",
        author: "David Chen",
        role: "Restaurant Owner"
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
            {/* Abstract Background Element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="md:w-1/3">
                        <h2 className="text-4xl font-bold font-serif mb-6">Trusted by the Community</h2>
                        <p className="text-primary-foreground/80 text-lg mb-8">
                            Don't just take our word for it. Here is what our clients have to say about their experience working with us.
                        </p>
                        <div className="flex gap-2">
                            <div className="h-2 w-12 bg-accent rounded-full" />
                            <div className="h-2 w-2 bg-accent/50 rounded-full" />
                            <div className="h-2 w-2 bg-accent/50 rounded-full" />
                        </div>
                    </div>

                    <div className="md:w-2/3 w-full">
                        <Carousel className="w-full">
                            <CarouselContent>
                                {testimonials.map((t, i) => (
                                    <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/2 pl-6">
                                        <Card className="bg-primary-foreground text-foreground border-none h-full">
                                            <CardContent className="p-8 flex flex-col h-full">
                                                <Quote className="h-8 w-8 text-accent mb-4 opacity-50" />
                                                <p className="text-lg italic text-muted-foreground mb-6 grow">"{t.quote}"</p>
                                                <div>
                                                    <p className="font-bold font-serif text-primary">{t.author}</p>
                                                    <p className="text-sm text-muted-foreground">{t.role}</p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-0 -translate-x-1/2 border-none bg-accent text-accent-foreground hover:bg-accent/90" />
                            <CarouselNext className="right-0 translate-x-1/2 border-none bg-accent text-accent-foreground hover:bg-accent/90" />
                        </Carousel>
                    </div>
                </div>
            </div>
        </section>
    );
}
