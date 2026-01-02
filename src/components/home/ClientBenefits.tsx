import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    emoji: "🎯",
    title: "Attract More Customers",
    description: "A professional website helps potential customers find and trust your business online.",
  },
  {
    emoji: "📱",
    title: "Always Available",
    description: "Your business information is accessible 24/7, even when your shop is closed.",
  },
  {
    emoji: "💬",
    title: "Easy Customer Contact",
    description: "WhatsApp integration and contact forms make it simple for customers to reach you.",
  },
  {
    emoji: "🚀",
    title: "Stand Out from Competition",
    description: "A modern website sets you apart from competitors who don't have an online presence.",
  },
];

const ClientBenefits = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-6">
              Why Your Business Needs a Website
            </h2>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4 bg-card p-4 rounded-xl shadow-card border border-border animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-2xl">{benefit.emoji}</span>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <div className="relative">
            <div className="bg-card rounded-2xl p-8 shadow-card-hover border border-border">
              <h3 className="font-heading font-bold text-2xl text-foreground mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how we can create the perfect website for your business. Free consultation, no obligations.
              </p>

              <div className="space-y-4">
                <a
                  href="https://wa.me/919500750704?text=Hi%2C%20I%20need%20a%20website%20for%20my%20business"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="whatsapp" size="lg" className="w-full">
                    <WhatsAppIcon className="w-5 h-5" />
                    Chat on WhatsApp
                  </Button>
                </a>

                <p className="text-center text-muted-foreground text-sm">
                  or call us at{" "}
                  <a href="tel:+919500750704" className="text-primary font-medium hover:underline">
                    +91 95007 50704
                  </a>
                </p>
              </div>

              {/* Trust Badge */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <span>✓ Free Consultation</span>
                  <span>•</span>
                  <span>✓ No Hidden Costs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientBenefits;
