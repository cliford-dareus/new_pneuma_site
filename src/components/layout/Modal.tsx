"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
} from "@/components/ui/dialog"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion";

import { cn } from "@/lib/utils"
import { useIsMobile } from "@/hooks/use-ismobile.tsx";
import { useEffect } from "react";
import { LucideCalendar, LucideClock, LucideCross, LucideShield } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';

type Props = {
    isOpen: boolean;
    onClose: React.Dispatch<React.SetStateAction<boolean>>;
};

export function Modal({ isOpen, onClose }: Props) {
    const isDesktop = !useIsMobile()
    const [state, handleSubmit] = useForm("mlgvawgo");

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [isOpen]);

    if (!isOpen) return null;

    if (state.succeeded) {
        onClose(false);
        alert("Thank you for your submission!");
    }

    if (isDesktop) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-[725px] p-0">
                    <div className="grid md:grid-cols-5 h-full">
                        <div className="md:col-span-2 bg-primary p-8 text-white hidden md:flex flex-col justify-between rounded-md">
                            <div>
                                <h3 className="text-2xl font-bold mb-4">Elite Strategy Session</h3>
                                <p className="text-indigo-100 text-sm leading-relaxed mb-8">
                                    Begin your journey towards financial clarity and robust protection with our top-tier advisors.
                                </p>
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3 text-xs">
                                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                            <LucideShield className="w-4 h-4" />
                                        </div>
                                        <span>Initial Portfolio Audit</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs">
                                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                            <LucideCalendar className="w-4 h-4" />
                                        </div>
                                        <span>Custom Strategy Deck</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs">
                                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                            <LucideClock className="w-4 h-4" />
                                        </div>
                                        <span>Direct Access line</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-[10px] text-indigo-200 uppercase tracking-widest font-bold">
                                Guaranteed response within 4h.
                            </div>
                        </div>

                        <div className="md:col-span-3 p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-slate-900">Book Consultation</h3>
                                <button onClick={() => onClose(false)} className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                                    <LucideCross className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="fullName" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                                    <input
                                        name="fullName"
                                        id="fullName"
                                        required
                                        type="text"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-sm"
                                        placeholder="Jane Doe"
                                    />
                                    <ValidationError
                                        prefix="Full Name"
                                        field="fullName"
                                        errors={state.errors}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Email
                                        </label>
                                        <input
                                            required
                                            type="email"
                                            id="email"
                                            name="email"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-sm"
                                            placeholder="jane@example.com"
                                        />
                                        <ValidationError
                                            prefix="Email"
                                            field="email"
                                            errors={state.errors}
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="tel"
                                            className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
                                        >
                                            Phone
                                        </label>
                                        <input
                                            name="tel"
                                            id="tel"
                                            type="tel"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-sm"
                                            placeholder="(555) 000-0000"
                                        />
                                        <ValidationError
                                            prefix="Phone"
                                            field="tel"
                                            errors={state.errors}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="service"
                                        className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
                                    >
                                        Service of Interest
                                    </label>
                                    <select
                                        name="service"
                                        id="service"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-sm appearance-none"
                                    >
                                        <option value="">Select a service...</option>
                                        <option value="Tax Planning">Tax Planning & Strategy</option>
                                        <option value="Personal Income Tax">Personal Income Tax</option>
                                        <option value="Audit Defense">Audit Defense</option>
                                        <option value="Health & Life Insurance">Health & Life Insurance</option>
                                        <option value="Commercial Liability">Commercial Liability</option>
                                        <option value="Asset & Property">Asset & Property Insurance</option>
                                    </select>
                                    <ValidationError
                                        prefix="Service"
                                        field="service"
                                        errors={state.errors}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="briefContext"
                                        className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
                                    >
                                        Brief Context
                                    </label>
                                    <textarea
                                        rows={3}
                                        id="briefContext"
                                        name="briefContext"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none transition-all text-sm resize-none"
                                        placeholder="Tell us a bit about your situation..."
                                    ></textarea>
                                    <ValidationError
                                        prefix="Brief Context"
                                        field="briefContext"
                                        errors={state.errors}
                                    />
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 hover:bg-accent transition-all"
                                >
                                    Send Strategy Request
                                </motion.button>
                                <p className="text-[10px] text-slate-400 text-center px-4 leading-relaxed">
                                    By submitting, you agree to our privacy policy and consent to a financial advisor contacting you regarding your request.
                                </p>
                            </form>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        )
    }

    return (
        <Drawer open={isOpen} onOpenChange={onClose}>
            <DrawerContent>
                <DrawerHeader className="text-left">
                    <DrawerTitle>Edit profile</DrawerTitle>
                    <DrawerDescription>
                        Make changes to your profile here. Click save when you&apos;re done.
                    </DrawerDescription>
                </DrawerHeader>
                <ProfileForm className="px-4" />
                <DrawerFooter className="pt-2">
                    <DrawerClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}

function ProfileForm({ className }: React.ComponentProps<"form">) {
    return (
        <form className={cn("grid items-start gap-6", className)}>
            <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input type="email" id="email" defaultValue="shadcn@example.com" />
            </div>
            <div className="grid gap-3">
                <Label htmlFor="username">Username</Label>
                <Input id="username" defaultValue="@shadcn" />
            </div>
            <Button type="submit">Save changes</Button>
        </form>
    )
}
