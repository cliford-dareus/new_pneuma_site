import { createFileRoute } from '@tanstack/react-router'
import Navbar from "@/components/layout/Navbar.tsx";
import Hero from "@/components/sections/Hero.tsx";
import Services from "@/components/sections/Services.tsx";
import Testimonials from "@/components/sections/Testimonials.tsx";
import Contact from "@/components/sections/Contact.tsx";
import Footer from "@/components/layout/Footer.tsx";
import About from "@/components/sections/About.tsx";
import FAQ from "@/components/sections/Faq.tsx";
import { Modal } from "@/components/layout/Modal.tsx";
import { useEffect, useState } from "react";

export const Route = createFileRoute('/')({
    component: Index,
})

function Index() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-background font-sans text-foreground">
            <Navbar isConsultNowClick={setIsBookingOpen} isScrolled={isScrolled} />
            <main>
                <Hero isScheduleClick={setIsBookingOpen} />
                <Services />
                <About isContactSpecialistClick={setIsBookingOpen} />
                <FAQ />
                <Contact />
                <Testimonials />
            </main>
            <Footer />
            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
        </div>
    );
}
