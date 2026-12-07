import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";

type NavbarProps = {
    isConsultNowClick?: React.Dispatch<React.SetStateAction<boolean>>;
    isScrolled?: boolean;
};

export default function Navbar({ isConsultNowClick, isScrolled }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleConsultClick = () => {
        setIsOpen(false);
        if (isConsultNowClick) {
            isConsultNowClick(true);
        } else {
            const contactEl = document.getElementById("contact");
            if (contactEl) {
                contactEl.scrollIntoView({ behavior: "smooth" });
            } else {
                window.location.href = "/#contact";
            }
        }
    };

    return (
        <header
            className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
                isScrolled
                    ? "bg-background/95 backdrop-blur-md border-b border-border/80"
                    : "bg-background/90 backdrop-blur-sm border-b border-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
                {/* Zone 1: Single-line Brand Wordmark */}
                <Link
                    to="/"
                    className="font-serif text-xl md:text-2xl font-bold tracking-tight text-primary whitespace-nowrap shrink-0"
                >
                    Pneuma &amp; DoctorTax
                </Link>

                {/* Zone 2: 4–5 Clean Single-line Nav Links */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <a
                        href="/#services"
                        className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
                    >
                        Services
                    </a>
                    <Link
                        to="/about"
                        className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
                    >
                        Our firm
                    </Link>
                    <a
                        href="/#approach"
                        className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
                    >
                        Our approach
                    </a>
                    <Link
                        to="/career"
                        className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
                    >
                        Careers
                    </Link>
                    <a
                        href="/#faq"
                        className="hover:text-primary transition-colors whitespace-nowrap shrink-0"
                    >
                        FAQ
                    </a>
                </nav>

                {/* Zone 3: 1 Primary Action + Mobile Trigger */}
                <div className="flex items-center gap-3 shrink-0">
                    <button
                        type="button"
                        onClick={handleConsultClick}
                        className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                        Request a Consultation
                    </button>

                    <div className="md:hidden">
                        <Sheet open={isOpen} onOpenChange={setIsOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                                    <Menu className="h-5 w-5 text-primary" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="px-6 pt-12">
                                <div className="flex flex-col gap-5">
                                    <Link
                                        to="/"
                                        onClick={() => setIsOpen(false)}
                                        className="text-base font-medium text-primary py-2 border-b border-border/60"
                                    >
                                        Home
                                    </Link>
                                    <a
                                        href="/#services"
                                        onClick={() => setIsOpen(false)}
                                        className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
                                    >
                                        Services
                                    </a>
                                    <Link
                                        to="/about"
                                        onClick={() => setIsOpen(false)}
                                        className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
                                    >
                                        Our firm
                                    </Link>
                                    <a
                                        href="/#approach"
                                        onClick={() => setIsOpen(false)}
                                        className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
                                    >
                                        Our approach
                                    </a>
                                    <Link
                                        to="/career"
                                        onClick={() => setIsOpen(false)}
                                        className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
                                    >
                                        Careers
                                    </Link>
                                    <a
                                        href="/#faq"
                                        onClick={() => setIsOpen(false)}
                                        className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
                                    >
                                        FAQ
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleConsultClick}
                                        className="mt-4 w-full py-3 px-5 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-colors whitespace-nowrap"
                                    >
                                        Request a Consultation
                                    </button>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    );
}
