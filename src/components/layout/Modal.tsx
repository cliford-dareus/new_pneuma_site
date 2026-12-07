"use client"

import * as React from "react"
import {
    Dialog,
    DialogContent,
    DialogTitle,
} from "@/components/ui/dialog"
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"
import { useIsMobile } from "@/hooks/use-ismobile.tsx";
import { useEffect } from "react";
import { Calendar, CheckCircle2, Clock, Shield, X } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';

type Props = {
    isOpen: boolean;
    onClose: React.Dispatch<React.SetStateAction<boolean>>;
};

export function Modal({ isOpen, onClose }: Props) {
    const isDesktop = !useIsMobile();
    const [state, handleSubmit] = useForm("mlgvawgo");

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const formContent = state.succeeded ? (
        <div className="py-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-secondary/40 text-primary flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-accent" />
            </div>
            <h4 className="text-xl font-serif font-bold text-primary">Request received</h4>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Thank you for reaching out. One of our Enrolled Agents or insurance advisors will contact you within one business day.
            </p>
            <button
                type="button"
                onClick={() => onClose(false)}
                className="mt-4 px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors cursor-pointer"
            >
                Close window
            </button>
        </div>
    ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="modal-fullName" className="block text-xs font-medium text-muted-foreground mb-1.5">
                    Full name
                </label>
                <input
                    name="fullName"
                    id="modal-fullName"
                    required
                    type="text"
                    className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all text-sm text-foreground"
                    placeholder="Jane Doe"
                />
                <ValidationError prefix="Full Name" field="fullName" errors={state.errors} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="modal-email" className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Email
                    </label>
                    <input
                        required
                        type="email"
                        id="modal-email"
                        name="email"
                        className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all text-sm text-foreground"
                        placeholder="jane@example.com"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
                <div>
                    <label htmlFor="modal-tel" className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Phone
                    </label>
                    <input
                        name="tel"
                        id="modal-tel"
                        type="tel"
                        className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all text-sm text-foreground"
                        placeholder="(305) 555-0000"
                    />
                    <ValidationError prefix="Phone" field="tel" errors={state.errors} />
                </div>
            </div>

            <div>
                <label htmlFor="modal-service" className="block text-xs font-medium text-muted-foreground mb-1.5">
                    Service of interest
                </label>
                <select
                    name="service"
                    id="modal-service"
                    className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all text-sm text-foreground"
                >
                    <option value="">Select a service...</option>
                    <option value="Tax Planning">Tax Preparation &amp; Strategy</option>
                    <option value="Personal Income Tax">Personal &amp; Corporate Filing</option>
                    <option value="Audit Defense">IRS Audit Defense</option>
                    <option value="Health & Life Insurance">Life &amp; Health Insurance</option>
                    <option value="Business Consulting">Business Incorporation &amp; Payroll</option>
                    <option value="Immigration">Immigration &amp; Document Translation</option>
                </select>
                <ValidationError prefix="Service" field="service" errors={state.errors} />
            </div>

            <div>
                <label htmlFor="modal-briefContext" className="block text-xs font-medium text-muted-foreground mb-1.5">
                    How can we help?
                </label>
                <textarea
                    rows={3}
                    id="modal-briefContext"
                    name="briefContext"
                    className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all text-sm text-foreground resize-none"
                    placeholder="Tell us briefly about your tax, insurance, or business needs..."
                />
                <ValidationError prefix="Brief Context" field="briefContext" errors={state.errors} />
            </div>

            <button
                type="submit"
                disabled={state.submitting}
                className="w-full py-3 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors cursor-pointer disabled:opacity-60"
            >
                {state.submitting ? "Sending request..." : "Send consultation request"}
            </button>
            <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
                By submitting, you agree to an advisor contacting you regarding your inquiry.
            </p>
        </form>
    );

    if (isDesktop) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-[740px] p-0 overflow-hidden rounded-2xl border border-border [&>button]:hidden">
                    <DialogTitle className="sr-only">Request a Consultation</DialogTitle>
                    <div className="grid md:grid-cols-5 h-full">
                        <div className="md:col-span-2 bg-primary p-8 text-primary-foreground flex flex-col justify-between">
                            <div>
                                <p className="text-xs font-medium text-secondary mb-3">
                                    Pneuma &amp; DoctorTax
                                </p>
                                <h3 className="text-2xl font-serif font-bold mb-3 leading-snug">
                                    Let&apos;s plan your next step.
                                </h3>
                                <p className="text-primary-foreground/75 text-sm leading-relaxed mb-8">
                                    Meet one-on-one with an Enrolled Agent or licensed insurance specialist to review your goals.
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-xs text-primary-foreground/90">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                            <Shield className="w-4 h-4 text-secondary" />
                                        </div>
                                        <span>Prior Return &amp; Coverage Review</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-primary-foreground/90">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                            <Calendar className="w-4 h-4 text-secondary" />
                                        </div>
                                        <span>Tailored Strategy &amp; Filing Plan</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-primary-foreground/90">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                            <Clock className="w-4 h-4 text-secondary" />
                                        </div>
                                        <span>Year-Round Advisor Access</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-xs text-primary-foreground/60 pt-8 border-t border-white/10">
                                Response within 1 business day · Remote or in-office
                            </p>
                        </div>

                        <div className="md:col-span-3 p-8 bg-background">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-serif font-bold text-primary">Request a Consultation</h3>
                                <button
                                    type="button"
                                    onClick={() => onClose(false)}
                                    aria-label="Close modal"
                                    className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-surface transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            {formContent}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Drawer open={isOpen} onOpenChange={onClose}>
            <DrawerContent className="px-4 pb-8 max-h-[90vh] overflow-y-auto">
                <DrawerHeader className="text-left px-0">
                    <DrawerTitle className="font-serif text-xl text-primary">Request a Consultation</DrawerTitle>
                </DrawerHeader>
                {formContent}
            </DrawerContent>
        </Drawer>
    );
}
