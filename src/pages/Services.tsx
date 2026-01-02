import { Helmet } from "react-helmet-async";
import { Globe, Smartphone, ShoppingBag, Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe,
    title: "Basic Business Website",
    // price: "Starting from ₹9,999",
    description: "Perfect for small shops and service businesses who want to establish their online presence. Clean, simple, and effective.",
    features: [
      "5 Pages (Home, About, Services, Gallery, Contact)",
      "Mobile Responsive Design",
      "Contact Form with Email Notification",
      "Google Maps Integration",
      "WhatsApp Chat Button",
      "Basic SEO Setup",
      "1 Month Free Support",
    ],
    ideal: ["Small retail shops", "Local service providers", "Home businesses", "Freelancers"],
    popular: false,
  },
  {
    icon: Smartphone,
    title: "Professional Business Website",
    price: "Starting from ₹19,999",
    description: "Complete business solution with advanced features for established companies looking to grow their online presence.",
    features: [
      "10+ Custom Pages",
      "Premium Responsive Design",
      "Advanced Contact Forms",
      "Social Media Integration",
      "Google Analytics Setup",
      "Full SEO Optimization",
      "Speed Optimization",
      "SSL Certificate Setup",
      "3 Months Free Support",
    ],
    ideal: ["Clinics & Hospitals", "Professional offices", "Growing businesses", "Service agencies"],
    popular: true,
  },
  {
    icon: ShoppingBag,
    title: "Product / Catalog Website",
    price: "Starting from ₹24,999",
    description: "Showcase your products beautifully with our catalog website. Perfect for textile shops, manufacturers, and wholesale businesses.",
    features: [
      "Unlimited Product Pages",
      "Category & Filter System",
      "Product Image Gallery",
      "WhatsApp Product Inquiry",
      "Search Functionality",
      "Image Optimization",
      "Admin Panel for Updates",
      "Full SEO Optimization",
      "6 Months Free Support",
    ],
    ideal: ["Textile & Saree shops", "Manufacturers", "Wholesale distributors", "Showrooms"],
    popular: false,
  },
];

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Web Development Services in Tamil Nadu | Shastik Web Solutions</title>
        <meta
          name="description"
          content="Professional website development agency in Elampillai, Salem. We offer business websites, e-commerce catalogs, and custom web solutions for clients all around Tamil Nadu. Expert web design at honest prices."
        />
        <meta
          name="keywords"
          content="Web development services Tamil Nadu, Website design agency Salem, E-commerce catalog developer, Professional web designers Elampillai"
        />
        <link rel="canonical" href="https://shastikweb.com/services" />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="gradient-hero py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading font-bold text-3xl md:text-5xl text-primary-foreground mb-4">
              Our Website Design Services
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Professional, scalable, and affordable website solutions for businesses in Salem, Elampillai, and across all of Tamil Nadu.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`relative bg-card rounded-2xl p-6 lg:p-8 shadow-card border transition-all duration-300 hover:shadow-card-hover animate-fade-in ${service.popular ? "border-primary ring-2 ring-primary/20" : "border-border"
                    }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Popular Badge */}
                  {service.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-primary-foreground" />
                  </div>

                  {/* Title & Price */}
                  <h2 className="font-heading font-bold text-xl text-foreground mb-2">
                    {service.title}
                  </h2>
                  {/* <p className="text-primary font-semibold text-lg mb-4">{service.price}</p> */}

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-6">{service.description}</p>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-foreground text-sm mb-3">What's Included:</h3>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                          <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Ideal For */}
                  <div className="pt-4 border-t border-border mb-6">
                    <h3 className="font-semibold text-foreground text-sm mb-2">Ideal For:</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.ideal.map((item) => (
                        <span
                          key={item}
                          className="bg-secondary text-secondary-foreground text-xs px-3 py-1 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/919500750704?text=Hi%2C%20I'm%20interested%20in%20the%20${encodeURIComponent(service.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant={service.popular ? "default" : "outline"}
                      className="w-full"
                      size="lg"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Get Quote
                    </Button>
                  </a>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-16 bg-muted/50 rounded-2xl p-8 text-center">
              <h3 className="font-heading font-bold text-2xl text-foreground mb-4">
                Need Something Custom?
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                Every business is unique. If you need custom features or have specific requirements, let's discuss. We'll create a tailored solution just for you.
              </p>
              <a
                href="https://wa.me/919500750704?text=Hi%2C%20I%20have%20a%20custom%20website%20requirement"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="default" size="lg">
                  <WhatsAppIcon className="w-5 h-5" />
                  Discuss Your Requirements
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Services;
