import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import shastikFashion from "@/assets/shastik_fashtion_preview.png";
import motherGreencare from "@/assets/mother-greencare.png";

const projects = [
  {
    title: "Shastik Fashion",
    category: "Saree Ecommerce",
    description: "Premium e-commerce platform for handcrafted sarees with seamless shopping experience.",
    image: shastikFashion,
    url: "https://shastikfashion.vercel.app/",
  },
  {
    title: "Mother Greencare",
    category: "Nursery & Landscaping",
    description: "Digital catalog and service portal for professional landscaping and nursery services.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=400&fit=crop",
    url: "https://mothergreencare.in/",
  },
];

const PortfolioPreview = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Work</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
            Recent Projects
          </h2>
          <p className="text-muted-foreground">
            A showcase of our recent work for various businesses, from e-commerce to landscaping.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {projects.map((project, index) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border animate-fade-in block"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-primary-foreground font-medium text-sm">Visit Site</span>
                    <ExternalLink className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>
                {/* Demo Badge */}
                <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full">
                  Live Site
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <span className="text-primary text-xs font-medium uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="font-heading font-semibold text-lg text-foreground mt-1 mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/portfolio">
            <Button variant="outline" size="lg">
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPreview;
