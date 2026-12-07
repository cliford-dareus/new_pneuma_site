import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MapPin, Phone } from "lucide-react";
import { Social } from "@/components/sections/Social.tsx";
import { useForm, ValidationError } from '@formspree/react';

export default function Contact() {
    const [state, handleSubmit] = useForm("mlgvawgo");

    if (state.succeeded) {
        return <div>Thank you for your message!</div>;
    }

    return (
        <section id="contact" className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="bg-primary/5 rounded-2xl p-4 md:p-8">
                    <div className="mb-12 md:max-w-1/2">
                        <h2 className="text-4xl font-bold font-serif text-primary mb-4">Let's Discuss Your Financial
                            Future</h2>
                        <p className="text-lg text-muted-foreground">
                            Ready to maximize your tax refund or secure your family's future with the right
                            insurance? Contact us today for a free consultation.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 ">
                        <Card className="border-border/50 shadow-lg">
                            <CardContent className="p-4 md:p-12">
                                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name</Label>
                                            <Input id="name" placeholder="John Doe" />
                                            <ValidationError
                                                prefix="Name"
                                                field="name"
                                                errors={state.errors}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email Address</Label>
                                            <Input id="email" type="email" placeholder="john@example.com" />
                                            <ValidationError
                                                prefix="Email"
                                                field="email"
                                                errors={state.errors}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Phone Number</Label>
                                            <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                                            <ValidationError
                                                prefix="Phone"
                                                field="phone"
                                                errors={state.errors}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="service">Service Interested In</Label>
                                            <Select name="service">
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a service" />
                                                </SelectTrigger>
                                                <SelectContent id="service">
                                                    <SelectItem value="tax">Tax Preparation</SelectItem>
                                                    <SelectItem value="insurance">Insurance</SelectItem>
                                                    <SelectItem value="consulting">Business Consulting</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <ValidationError
                                                prefix="Service"
                                                field="service"
                                                errors={state.errors}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message</Label>
                                            <Textarea
                                                id="message"
                                                placeholder="Tell us a bit about what you're looking for..."
                                                className="min-h-30"
                                            />
                                            <ValidationError
                                                prefix="Message"
                                                field="message"
                                                errors={state.errors}
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2 pt-4">
                                        <Button
                                            className="w-full md:w-auto min-w-50 text-lg h-12 bg-primary hover:bg-primary/90">
                                            Send Message
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>

                        <div className="space-y-6">
                            <Card className="p-4 border-l-4 border-l-secondary shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <MapPin className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">Visit Our Office</h4>
                                        <p className="text-muted-foreground">633 NE 167 St Suite 1011<br />North Miami
                                            Beach, FL 33162</p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-4 border-l-4 border-l-secondary shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <Phone className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">Call Us</h4>
                                        <p className="text-muted-foreground">(305) 555-0123</p>
                                        <p className="text-sm text-muted-foreground">Mon-Fri: 9am - 6pm</p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-4 border-l-4 border-l-secondary shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <Mail className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">Email Us</h4>
                                        <p className="text-muted-foreground">contact@pneumafinancial.com</p>
                                    </div>
                                </div>
                            </Card>

                            <Social />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
