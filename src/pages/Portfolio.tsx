import { Helmet } from "react-helmet-async";
import { ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import shastikFashion from "@/assets/shastik_fashtion_preview.png";
import motherGreencare from "@/assets/mother-greencare.png";
const projects = [
  {
    title: "Shastik Fashion",
    category: "E-Commerce / Textile",
    description: "A premium e-commerce platform dedicated to handcrafted sarees, blending traditional Indian artistry with a modern shopping experience. Features include a curated collection, secure checkout, and WhatsApp integration.",
    features: ["E-commerce Functionality", "Product Catalog", "User Accounts", "WhatsApp Support", "Mobile Optimized"],
    image: shastikFashion,
    color: "from-rose-700 to-rose-900",
    url: "https://shastikfashion.vercel.app/",
  },
  {
    title: "Mother Greencare",
    category: "Nursery & Landscaping",
    description: "A comprehensive digital catalog and service portal for a leading nursery and landscaping provider. Showcases professional garden design services and a vast collection of plants with a clean, nature-focused design.",
    features: ["Service Showcase", "Plant Catalog", "Project Gallery", "Inquiry Forms", "WhatsApp Chat"],
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=500&fit=crop",
    color: "from-green-600 to-emerald-800",
    url: "https://mothergreencare.in/",
  },
];

const Portfolio = () => {
  return (
    <>
      <Helmet>
        <title>Portfolio - Website Design Projects | Shastik Web Solutions Salem</title>
        <meta
          name="description"
          content="View our website design portfolio. Demo projects for textile shops, clinics, and manufacturing companies in Salem & Elampillai. See what we can build for your business."
        />
        <meta
          name="keywords"
          content="Website developer portfolio Salem, Web design samples Elampillai, Business website examples Tamil Nadu"
        />
        <link rel="canonical" href="https://shastikweb.com/portfolio" />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="gradient-hero py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading font-bold text-3xl md:text-5xl text-primary-foreground mb-4">
              Our Success Stories
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              We help businesses build a strong digital presence with custom-designed websites.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2">
              <span className="text-primary-foreground/90 text-sm">🚀 Delivering professional web solutions</span>
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="space-y-16">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className={`grid lg:grid-cols-2 gap-8 items-center animate-fade-in ${index % 2 === 1 ? "lg:grid-flow-dense" : ""
                    }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Image */}
                  <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <div className="relative group rounded-2xl overflow-hidden shadow-card-hover">
                      <img
                        src={project.image}
                        alt={`${project.title} website design`}
                        className="w-full h-72 md:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
                      <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-medium px-3 py-1 rounded-full">
                        Live Project
                      </div>
                      <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="secondary" size="lg">
                            <ExternalLink className="w-4 h-4" />
                            Visit Site
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mt-2 mb-4">
                      {project.title}
                    </h2>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="bg-secondary text-secondary-foreground text-sm px-3 py-1 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-20 bg-muted/50 rounded-2xl p-8 md:p-12 text-center">
              <h3 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-4">
                Ready to Build Your Digital Presence?
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Every business is unique. We'll work closely with you to design a website that perfectly matches your brand and goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/919500750704?text=Hi%2C%20I%20saw%20your%20portfolio%20and%20I'm%20interested%20in%20getting%20a%20website"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="whatsapp" size="lg">
                    <WhatsAppIcon className="w-5 h-5" />
                    Start Your Project
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Portfolio;
