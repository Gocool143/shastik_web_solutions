import { Phone, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-hero py-16 md:py-24 lg:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[hsl(142_70%_50%)] animate-pulse" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Trusted Agency for Businesses Across Tamil Nadu
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Website Development in <span className="text-white">Salem & Elampillai</span> for Growing Businesses
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Simple, affordable, and mobile-friendly websites for textile shops, clinics, manufacturers & small businesses. Get your business online with a professional website.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <a
              href="https://wa.me/919500750704?text=Hi%2C%20I%20need%20a%20website%20for%20my%20business"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="whatsapp" size="xl">
                <WhatsAppIcon className="w-5 h-5" />
                Get Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <a href="tel:+919500750704">
              <Button variant="heroOutline" size="xl">
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-10 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            {[
              { value: "50+", label: "Websites Built" },
              { value: "100%", label: "Client Satisfaction" },
              { value: "5+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading font-bold text-2xl md:text-3xl text-primary-foreground">{stat.value}</div>
                <div className="text-primary-foreground/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
