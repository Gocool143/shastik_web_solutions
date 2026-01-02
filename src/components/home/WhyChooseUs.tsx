import { MapPin, Smartphone, IndianRupee, HeartHandshake, Clock, Headphones } from "lucide-react";

const reasons = [
  {
    icon: MapPin,
    title: "Local Expertise",
    description: "Based in Salem & Elampillai, we understand local businesses and their unique needs. Face-to-face meetings available.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Your website will look perfect on all devices. 80% of customers browse on mobile – we prioritize that.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description: "Honest, transparent pricing with no hidden costs. Quality websites that fit your budget.",
  },
  {
    icon: HeartHandshake,
    title: "Direct Communication",
    description: "No middlemen. You'll work directly with the developer. Quick responses and clear communication.",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Get your website ready in 7-14 days. We value your time and deliver on schedule.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "Free support after launch. We're always available to help with updates and questions.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
            Your Trusted Web Design Partner in Salem
          </h2>
          <p className="text-muted-foreground">
            Building websites with honesty, quality, and care for local businesses since 2019.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="bg-card rounded-xl p-6 shadow-card border border-border hover:border-primary/20 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
