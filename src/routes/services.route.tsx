import { createFileRoute, Outlet } from '@tanstack/react-router'
import Navbar from "@/components/layout/Navbar.tsx";
import Footer from "@/components/layout/Footer.tsx";
import { Modal } from '@/components/layout/Modal';
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/services')({
    component: RouteComponent,
})

function RouteComponent() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return <div>
        <Navbar isConsultNowClick={setIsBookingOpen} isScrolled={isScrolled} />
        <Outlet />
        <Footer />
        <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
    </div>
}
