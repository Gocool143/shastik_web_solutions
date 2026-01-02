import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const locations = [
    {
        name: "Salem",
        path: "/website-development-in-salem",
        description: "Professional web development and SEO services for businesses across Salem city.",
    },
    {
        name: "Elampillai",
        path: "/website-development-in-elampillai",
        description: "Specialized textile catalog and e-commerce websites for Elampillai manufacturers.",
    },
];

const ServiceArea = () => {
    return (
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Reach</span>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
                        Serving Businesses in Salem & Elampillai
                    </h2>
                    <p className="text-muted-foreground">
                        We provide local, personalized website development services with a deep understanding of your regional market.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {locations.map((loc) => (
                        <Link
                            key={loc.name}
                            to={loc.path}
                            className="group bg-card p-8 rounded-2xl border border-border hover:border-primary/50 hover:shadow-card-hover transition-all duration-300"
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-xl mb-2 flex items-center gap-2">
                                        Website Development in {loc.name}
                                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {loc.description}
                                    </p>
                                    <span className="text-primary text-sm font-semibold mt-4 block">Learn more about our {loc.name} services</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceArea;
