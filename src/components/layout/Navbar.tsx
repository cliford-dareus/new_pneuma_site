import { Button } from "@/components/ui/button";
import { Menu, Phone, Mail, LucideArrowRight } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import LOGOIMAGE from "@/assets/pneuma-logo.webp";
import {
    NavigationMenu, NavigationMenuContent,
    NavigationMenuItem, NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger
} from "@/components/ui/navigation-menu.tsx";

type NavbarProps = {
    isConsultNowClick?: React.Dispatch<React.SetStateAction<boolean>>;
    isScrolled?: boolean;
}

export default function Navbar({ isConsultNowClick }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav
            className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/60">
            <div className="hidden md:block bg-primary text-primary-foreground py-2 text-sm">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex space-x-6">
                        <span className="flex items-center gap-2"><Phone className="h-3 w-3" /> (305) 555-0123</span>
                        <span className="flex items-center gap-2"><Mail className="h-3 w-3" />contact@pneuma.pneumafinancial.com</span>
                    </div>
                    <div className="flex space-x-4">
                        <span className="hover:text-secondary cursor-pointer transition-colors">Client Portal</span>
                        <span className="hover:text-secondary cursor-pointer transition-colors">
                            <Link to="/career">
                                Careers
                            </Link>
                        </span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <div className="max-w-40 max-h-12 h-12 w-50">
                    <a href="/">
                        <img
                            className="object-cover w-full h-full"
                            src={LOGOIMAGE}
                            alt="Pneuma and DoctorTax brand logo"
                        />
                    </a>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <NavLinks isMobile={false} />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary/70 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
                        onClick={() => isConsultNowClick ? isConsultNowClick(true) : console.log("")}
                    >
                        Consult Now
                        <LucideArrowRight className="w-4 h-4" />
                    </motion.button>
                </div>

                {/* Mobile Nav */}
                <div className="md:hidden">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent className="px-4">
                            <div className="flex flex-col gap-6 mt-10">
                                <NavLinks isMobile={true} />
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-6 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2"
                                    onClick={() => isConsultNowClick ? isConsultNowClick(true) : console.log("")}
                                >
                                    Consult Now
                                </motion.button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
};

const NavLinks = ({ isMobile }: { isMobile: boolean }) => (
    <NavigationMenu className={isMobile ? "max-w-full items-start justify-start" : ""}>
        <NavigationMenuList className={isMobile ? "flex flex-col items-start w-full" : ""}>
            <NavigationMenuItem className="w-full">
                <NavigationMenuLink asChild className="text-sm font-medium hover:bg-transparent hover:text-accent transition-colors text-primary">
                    <Link to="/">Home</Link>
                </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem className="group">
                <NavigationMenuTrigger className="bg-transparent group-hover:bg-transparent">Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                    <ul className="w-96">
                        <ListItem href="/services/tax-preparation" title="Tax Preparation">
                            Re-usable components built with Tailwind CSS.
                        </ListItem>
                        <ListItem href="/services/comprehensive-insurance" title="Comprehensive Insurance">
                            How to install dependencies and structure your app.
                        </ListItem>
                        {/*<ListItem href="/services/business-consulting" title="Business Consulting">
                            Styles for headings, paragraphs, lists...etc
                        </ListItem>*/}
                        <ListItem href="/services/immigration" title="Immigration">
                            Styles for headings, paragraphs, lists...etc
                        </ListItem>
                    </ul>
                </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem className="w-full">
                <NavigationMenuLink asChild className="text-sm font-medium hover:bg-transparent hover:text-accent transition-colors text-primary">
                    <Link className="whitespace-nowrap" to="/about">About Us</Link>
                </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
                <NavigationMenuLink asChild className="text-sm font-medium hover:bg-transparent hover:text-accent transition-colors text-primary">
                    <a href="/#testimonials">Testimonials</a>
                </NavigationMenuLink>
            </NavigationMenuItem>
        </NavigationMenuList>
    </NavigationMenu>
);

function ListItem({
    title,
    children,
    href,
    ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
    return (
        <li {...props}>
            <NavigationMenuLink asChild>
                <Link to={href}>
                    <div className="flex flex-col gap-1 text-sm">
                        <div className="leading-none font-medium">{title}</div>
                        <div className="text-muted-foreground line-clamp-2">{children}</div>
                    </div>
                </Link>
            </NavigationMenuLink>
        </li>
    )
}
