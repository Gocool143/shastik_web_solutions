import { Link } from "react-router-dom";
import { Globe, Smartphone, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe,
    title: "Basic Business Website",
    description: "Perfect for small shops and service businesses. Get a simple, professional online presence with all essential pages.",
    features: ["5 Pages", "Mobile Responsive", "Contact Form", "Google Maps"],
    ideal: "Small shops, local services",
  },
  {
    icon: Smartphone,
    title: "Professional Website",
    description: "Complete business website with advanced features for growing companies. Modern design with all the bells and whistles.",
    features: ["10+ Pages", "SEO Optimized", "Social Media Integration", "Analytics"],
    ideal: "Clinics, offices, agencies",
  },
  {
    icon: ShoppingBag,
    title: "Product Catalog Website",
    description: "Showcase your products beautifully. Perfect for manufacturers, distributors, and wholesale businesses.",
    features: ["Product Gallery", "Category Pages", "WhatsApp Inquiry", "Image Optimization"],
    ideal: "Textile shops, manufacturers",
  },
];

const ServicesOverview = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
            Website Solutions for Every Business
          </h2>
          <p className="text-muted-foreground">
            Choose the right package for your business needs. Simple pricing, no hidden costs.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border hover:border-primary/20 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Ideal For */}
              <div className="pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground">Ideal for: </span>
                <span className="text-xs font-medium text-foreground">{service.ideal}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="outline" size="lg">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
