import { Facebook, Linkedin, Twitter } from "lucide-react";

export const Social = () => {
    return (
        <div className="flex gap-4 mt-6">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Linkedin className="h-4 w-4" />
            </a>
        </div>
    );
};
