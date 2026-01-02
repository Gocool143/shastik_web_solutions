import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";

const StickyMobileButtons = () => {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden bg-background border-t border-border p-2 gap-2">
            <a href="tel:+919500750704" className="flex-1">
                <Button variant="outline" className="w-full rounded-full gap-2 h-12 border-primary text-primary hover:bg-primary/5">
                    <Phone className="w-4 h-4" />
                    Call Us
                </Button>
            </a>
            <a href="https://wa.me/919500750704" className="flex-1">
                <Button variant="whatsapp" className="w-full rounded-full gap-2 h-12 shadow-lg">
                    <WhatsAppIcon className="w-5 h-5" />
                    WhatsApp
                </Button>
            </a>
        </div>
    );
};

export default StickyMobileButtons;
