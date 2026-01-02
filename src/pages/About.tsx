import { Helmet } from "react-helmet-async";
import { Heart, Target, Users, Award, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";

const values = [
  {
    icon: Heart,
    title: "Honesty First",
    description: "Transparent pricing with no hidden costs. We provide exactly what your business needs – nothing more, nothing less.",
  },
  {
    icon: Target,
    title: "Results Focused",
    description: "Every website we build is designed to attract customers and scale your business, combining aesthetics with functionality.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description: "You work directly with our core team. No middlemen, ensuring quick communication and personalized attention to your project.",
  },
  {
    icon: Award,
    title: "Quality Excellence",
    description: "Modern, mobile-first designs that load fast and work perfectly on all devices, adhering to industry best practices.",
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Shastik Web Solutions - Website Development Agency in Elampillai & Salem</title>
        <meta
          name="description"
          content="Shastik Web Solutions is a leading website development agency based in Elampillai, Salem. We provide professional web design services across all of Tamil Nadu, helping businesses grow online."
        />
        <meta
          name="keywords"
          content="Website development agency Elampillai, Web design company Salem, Best web developers Tamil Nadu, Professional website designers India"
        />
        <link rel="canonical" href="https://shastikweb.com/about" />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="gradient-hero py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading font-bold text-3xl md:text-5xl text-primary-foreground mb-4">
              About Our Agency
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Professional website development agency based in Elampillai, serving businesses all around Tamil Nadu.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card-hover">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                    alt="Shastik Web Solutions Office"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 bg-card rounded-xl p-4 shadow-card-hover border border-border">
                  <div className="text-center">
                    <div className="font-heading font-bold text-3xl text-primary">5+</div>
                    <div className="text-sm text-muted-foreground">Years of Excellence</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div>
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Agency</span>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-6">
                  Creative Web Solutions for Your Business
                </h2>

                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Shastik Web Solutions is a premier website development agency headquartered in Elampillai, Salem. We specialize in creating high-performance, visually stunning websites that help businesses establish a powerful digital presence.
                  </p>
                  <p>
                    With a dedicated team of passionate developers and designers, we bring innovative ideas to life. Our approach combines technical expertise with creative strategy to deliver results that exceed expectations.
                  </p>
                  <p>
                    From small business catalogs to complex e-commerce platforms, we have the experience and skills to handle projects of all sizes. We take pride in our transparent process, ensuring our clients are involved and informed at every stage of development.
                  </p>
                  <p>
                    Based in Elampillai, we are strategically positioned to serve local businesses while providing our expert services all around Tamil Nadu. We believe every business deserves a professional website that works as hard as they do.
                  </p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://wa.me/919500750704?text=Hi%2C%20I'm%20interested%20in%20your%20web%20agency%20services"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="whatsapp" size="lg">
                      <WhatsAppIcon className="w-5 h-5" />
                      Get in Touch
                    </Button>
                  </a>
                  <a href="tel:+919500750704">
                    <Button variant="outline" size="lg">
                      <Phone className="w-5 h-5" />
                      Call Agent
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Values</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2">
                What We Stand For
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="bg-card rounded-xl p-6 shadow-card border border-border text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local Focus */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Reach</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-6">
                Serving All Around Tamil Nadu
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                While our main office is located in Elampillai, Salem, we provide our expert website development services all around Tamil Nadu. We've successfully delivered projects for clients in various districts, ensuring that distance is never a barrier to quality web solutions.
              </p>

              <div className="bg-muted/50 rounded-2xl p-6 md:p-8 inline-block">
                <p className="text-foreground font-medium mb-4">Areas I Serve:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Salem", "Elampillai", "Omalur", "Mettur", "Attur", "Sankari", "Edappadi"].map((area) => (
                    <span
                      key={area}
                      className="bg-card text-foreground text-sm px-4 py-2 rounded-full border border-border"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
