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
import { useEffect, useState } from "react";
import { ArrowRight, Calendar, CheckCircle2, Clock, Shield, X } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';

type Props = {
    isOpen: boolean;
    onClose: React.Dispatch<React.SetStateAction<boolean>>;
};

const modalServices = [
    "Tax Preparation & Planning",
    "Comprehensive Insurance",
    "IRS Audit Defense",
    "Business & Immigration",
];

export function Modal({ isOpen, onClose }: Props) {
    const isDesktop = !useIsMobile();
    const [state, handleSubmit] = useForm("mlgvawgo");
    const [selectedService, setSelectedService] = useState(modalServices[0]);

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
            <div className="w-12 h-12 rounded-xl bg-secondary/40 text-primary flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-accent" />
            </div>
            <h4 className="font-sans text-2xl font-bold tracking-tight text-primary">
                Request received
            </h4>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Thank you for reaching out. One of our Enrolled Agents or insurance advisors will contact you within one business day.
            </p>
            <button
                type="button"
                onClick={() => onClose(false)}
                className="mt-2 w-fit px-5 py-2.5 bg-primary text-primary-foreground text-xs sm:text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
            >
                Close window
            </button>
        </div>
    ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Interactive Service Selector */}
            <div>
                <p className="block text-xs font-medium text-muted-foreground mb-2">
                    Support needed
                </p>
                <input type="hidden" name="service" value={selectedService} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {modalServices.map((option) => {
                        const isSelected = selectedService === option;
                        return (
                            <button
                                key={option}
                                type="button"
                                onClick={() => setSelectedService(option)}
                                className={`px-3 py-2 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer border ${
                                    isSelected
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-surface text-foreground border-border/80 hover:border-primary/40"
                                }`}
                            >
                                {option}
                            </button>
                        );
                    })}
                </div>
                <ValidationError prefix="Service" field="service" errors={state.errors} />
            </div>

            <div>
                <label htmlFor="modal-fullName" className="block text-xs font-medium text-muted-foreground mb-1.5">
                    Full name
                </label>
                <input
                    name="fullName"
                    id="modal-fullName"
                    required
                    type="text"
                    className="w-full px-3.5 py-2.5 bg-surface border border-border/80 rounded-lg focus:border-primary focus:outline-none transition-colors text-sm text-foreground placeholder:text-muted-foreground/70"
                    placeholder="Jane Doe"
                />
                <ValidationError prefix="Full Name" field="fullName" errors={state.errors} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                    <label htmlFor="modal-email" className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Email
                    </label>
                    <input
                        required
                        type="email"
                        id="modal-email"
                        name="email"
                        className="w-full px-3.5 py-2.5 bg-surface border border-border/80 rounded-lg focus:border-primary focus:outline-none transition-colors text-sm text-foreground placeholder:text-muted-foreground/70"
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
                        className="w-full px-3.5 py-2.5 bg-surface border border-border/80 rounded-lg focus:border-primary focus:outline-none transition-colors text-sm text-foreground placeholder:text-muted-foreground/70"
                        placeholder="(305) 555-0000"
                    />
                    <ValidationError prefix="Phone" field="tel" errors={state.errors} />
                </div>
            </div>

            <div>
                <label htmlFor="modal-briefContext" className="block text-xs font-medium text-muted-foreground mb-1.5">
                    How can we help?
                </label>
                <textarea
                    rows={3}
                    id="modal-briefContext"
                    name="briefContext"
                    className="w-full px-3.5 py-2.5 bg-surface border border-border/80 rounded-lg focus:border-primary focus:outline-none transition-colors text-sm text-foreground placeholder:text-muted-foreground/70 resize-none"
                    placeholder="Tell us briefly about your tax, insurance, or business needs..."
                />
                <ValidationError prefix="Brief Context" field="briefContext" errors={state.errors} />
            </div>

            <div className="pt-2 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Response within 1 business day.
                </p>
                <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full sm:w-fit px-5 py-2.5 bg-primary text-primary-foreground text-xs sm:text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
                >
                    {state.submitting ? "Sending..." : "Send consultation request"}
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </form>
    );

    if (isDesktop) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-[820px] p-0 overflow-hidden rounded-2xl border border-border/80 [&>button]:hidden">
                    <DialogTitle className="sr-only">Request a Consultation</DialogTitle>
                    <div className="grid md:grid-cols-12 h-full">
                        {/* Left Midnight-Navy Halftone Sidebar */}
                        <div className="md:col-span-5 relative overflow-hidden bg-[#021624] p-7 sm:p-8 text-white flex flex-col justify-between">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                            >
                                <div className="absolute -bottom-20 -right-12 w-64 h-48 rounded-full bg-accent/30 blur-3xl" />
                                <div className="absolute -top-16 -left-10 w-52 h-40 rounded-full bg-primary/55 blur-3xl" />
                                <svg className="absolute inset-0 w-full h-full opacity-55">
                                    <defs>
                                        <pattern
                                            id="modalHalftone"
                                            width="5"
                                            height="5"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#modalHalftone)" />
                                </svg>
                            </div>

                            <div className="relative z-10">
                                <div className="pb-5 border-b border-white/15">
                                    <p className="text-xs font-medium tracking-wide text-secondary mb-2.5">
                                        Pneuma &amp; DoctorTax
                                    </p>
                                    <h3 className="text-2xl font-serif font-bold text-white leading-snug">
                                        Let&apos;s plan your next step.
                                    </h3>
                                    <p className="text-white/75 text-xs sm:text-sm leading-relaxed mt-2.5">
                                        Meet one-on-one with an Enrolled Agent or licensed insurance specialist to review your goals.
                                    </p>
                                </div>

                                <div className="divide-y divide-white/10 mt-2">
                                    <div className="py-3.5 flex items-center gap-3 text-xs text-white/90">
                                        <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                                            <Shield className="w-4 h-4 text-secondary" />
                                        </span>
                                        <span>Prior Return &amp; Coverage Review</span>
                                    </div>
                                    <div className="py-3.5 flex items-center gap-3 text-xs text-white/90">
                                        <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                                            <Calendar className="w-4 h-4 text-secondary" />
                                        </span>
                                        <span>Tailored Strategy &amp; Filing Plan</span>
                                    </div>
                                    <div className="py-3.5 flex items-center gap-3 text-xs text-white/90">
                                        <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                                            <Clock className="w-4 h-4 text-secondary" />
                                        </span>
                                        <span>Year-Round Advisor Access</span>
                                    </div>
                                </div>
                            </div>

                            <div className="relative z-10 pt-5 border-t border-white/15 text-[11px] text-white/60 space-y-1">
                                <p className="text-white/85 font-medium tabular-nums">(305) 336-4390 · contact@pneumafinancial.com</p>
                                <p>North Miami Beach, FL · In-office &amp; remote</p>
                            </div>
                        </div>

                        {/* Right Form Panel */}
                        <div className="md:col-span-7 relative overflow-hidden p-7 sm:p-8 bg-background">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-secondary/20 via-accent/5 to-transparent"
                            />
                            <div className="relative z-10">
                                <div className="flex justify-between items-start gap-4 pb-5 mb-5 border-b border-border/70">
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground">
                                            Consultation intake
                                        </p>
                                        <h3 className="font-sans text-2xl font-bold tracking-tight text-primary mt-0.5">
                                            Request a Consultation
                                        </h3>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => onClose(false)}
                                        aria-label="Close modal"
                                        className="p-2 rounded-lg border border-border/70 text-muted-foreground hover:text-primary hover:bg-surface transition-colors cursor-pointer shrink-0"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                {formContent}
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Drawer open={isOpen} onOpenChange={onClose}>
            <DrawerContent className="px-5 pb-8 max-h-[90vh] overflow-y-auto rounded-t-2xl">
                <DrawerHeader className="text-left px-0 pb-4 mb-4 border-b border-border/70">
                    <p className="text-xs font-medium text-muted-foreground">
                        Pneuma &amp; DoctorTax
                    </p>
                    <DrawerTitle className="font-sans text-xl font-bold tracking-tight text-primary">
                        Request a Consultation
                    </DrawerTitle>
                </DrawerHeader>
                {formContent}
            </DrawerContent>
        </Drawer>
    );
}

