import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Phone, CheckCircle2, TrendingUp, ShoppingBag, Globe, Share2 } from "lucide-react";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";

const ElampillaiLocation = () => {
    return (
        <>
            <Helmet>
                <title>Website Development in Elampillai | Web Design for Textile Businesses</title>
                <meta
                    name="description"
                    content="Specialized website development in Elampillai, Salem. We build product catalog and e-commerce websites for Elampillai textile businesses and saree manufacturers. Grow your sales globally!"
                />
                <meta
                    name="keywords"
                    content="website development in elampillai, web developer in elampillai, web design for textile business, saree catalog website developer"
                />
                <link rel="canonical" href="https://shastikweb.com/website-development-in-elampillai" />
            </Helmet>
            <LocalBusinessSchema />

            <main>
                {/* Hero Section */}
                <section className="gradient-hero py-20 md:py-32">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="font-heading font-bold text-4xl md:text-6xl text-primary-foreground mb-6">
                            Empowering Elampillai's Textile Heritage Online
                        </h1>
                        <p className="text-primary-foreground/90 text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
                            Based in Elampillai, we help saree manufacturers and textile owners reach global buyers with stunning catalog and e-commerce websites.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="https://wa.me/919500750704" target="_blank" rel="noopener noreferrer">
                                <Button variant="whatsapp" size="xl">
                                    <WhatsAppIcon className="w-5 h-5" />
                                    Get Your Online Catalog
                                </Button>
                            </a>
                            <a href="tel:+919500750704">
                                <Button variant="heroOutline" size="xl">
                                    <Phone className="w-5 h-5" />
                                    Free Call Discussion
                                </Button>
                            </a>
                        </div>
                    </div>
                </section>

                {/* Introduction Section */}
                <section className="py-16 md:py-24 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8">
                                The Best Website Developer in Elampillai for Your Business
                            </h2>
                            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    Elampillai is globally renowned for its traditional silk and cotton sarees. However, many manufacturers in Elampillai still rely on physical visits or WhatsApp groups to showcase their latest designs. It's time to upgrade. With a professional <strong>website development in Elampillai</strong>, you can showcase thousands of designs to buyers across India and the world.
                                </p>
                                <p>
                                    At <strong>Shastik Web Solutions</strong>, we are proud to be based right here in Elampillai. We understand the specific needs of the local textile industry. We don't just build a website; we build a digital catalog that highlights the intricate details of your weaves, the richness of your colors, and the reliability of your brand.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Focus on Textile Industry */}
                <section className="py-16 md:py-24 bg-muted/30">
                    <div className="container mx-auto px-4 text-center mb-16">
                        <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
                            Solutions Tailored for Elampillai Weavers & Dealers
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            We've developed a specialized framework for the textile industry that focuses on high-quality visuals and easy customer inquiries.
                        </p>
                    </div>
                    <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Digital Product Catalogs",
                                desc: "Organize your sarees by material, work, and price. Let buyers browse your collection like a digital showroom.",
                                icon: ShoppingBag
                            },
                            {
                                title: "WhatsApp Integrated Selling",
                                desc: "Every product comes with a 'Query on WhatsApp' button, making it easy for wholesale buyers to contact you.",
                                icon: TrendingUp
                            },
                            {
                                title: "Direct-to-Consumer eStore",
                                desc: "Start selling your sarees directly to customers across India with secure payment gateway and shipping integration.",
                                icon: Globe
                            }
                        ].map((feature, i) => (
                            <div key={i} className="bg-card p-10 rounded-2xl shadow-card border border-border transition-transform hover:-translate-y-2">
                                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 mx-auto">
                                    <feature.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="font-heading font-bold text-2xl mb-4">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Local Advantage Section */}
                <section className="py-16 md:py-24 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="order-2 lg:order-1 relative">
                                <img
                                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop"
                                    alt="Textile industry Elampillai"
                                    className="rounded-3xl shadow-2xl"
                                />
                                <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-xl border border-border hidden md:block">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                            <TrendingUp className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-xl">300% Growth</div>
                                            <div className="text-sm text-muted-foreground">in Digital Reach</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2">
                                <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
                                    The Advantage of Hiring a Local Web Designer in Elampillai
                                </h2>
                                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                    When you work with a local agency like Shastik Web Solutions, you get more than just a developer. You get a partner who knows the ground reality.
                                </p>
                                <div className="space-y-4 mb-8">
                                    {[
                                        "Direct in-person meetings at your office/home",
                                        "Deep understanding of Elampillai's textile niche",
                                        "Immediate local support whenever you need help",
                                        "Affordable pricing designed for local entrepreneurs",
                                        "Tamil & English communication for ease of work",
                                        "Customized training to manage your own website"
                                    ].map((benefit) => (
                                        <div key={benefit} className="flex items-center gap-3 text-foreground/80 font-medium">
                                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                                <CheckCircle2 className="w-4 h-4 text-primary" />
                                            </div>
                                            <span>{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                                <Button size="lg" className="rounded-full px-8">About Our Agency</Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Detailed Content Section */}
                <section className="py-16 md:py-24 bg-muted/10">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8">
                                How We Build Your Digital Presence in Elampillai
                            </h2>
                            <div className="space-y-8 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    Searching for a <strong>web developer in Elampillai</strong> might bring up many options, but none offer the tailored approach that we do. We realize that an Elampillai business owner isn't just looking for code; they're looking for a way to increase orders. Here's how we make that happen:
                                </p>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="bg-card p-6 rounded-xl border border-border">
                                        <h3 className="text-foreground font-bold text-xl mb-3">High-Resolution Visuals</h3>
                                        <p className="text-sm">We optimize your product images so the intricate zari work and fabric texture are clearly visible, while keeping the website loading speed super fast.</p>
                                    </div>
                                    <div className="bg-card p-6 rounded-xl border border-border">
                                        <h3 className="text-foreground font-bold text-xl mb-3">Mobile-First Experience</h3>
                                        <p className="text-sm">Since most buyers use smartphones, we ensure your catalog looks amazing on every device, from budget phones to premium tablets.</p>
                                    </div>
                                    <div className="bg-card p-6 rounded-xl border border-border">
                                        <h3 className="text-foreground font-bold text-xl mb-3">Secure & Scalable</h3>
                                        <p className="text-sm">As your business grows, your website should too. We build using modern technologies that can handle thousands of daily visitors effortlessly.</p>
                                    </div>
                                    <div className="bg-card p-6 rounded-xl border border-border">
                                        <h3 className="text-foreground font-bold text-xl mb-3">Local SEO Keywords</h3>
                                        <p className="text-sm">We target keywords like 'best saree manufacturers in Elampillai' to ensure B2B buyers find you when they use Google.</p>
                                    </div>
                                </div>
                                <p className="mt-8">
                                    Textile owners in Elampillai are known for their hard work and innovation. Our mission is to match that innovation with digital tools that put Elampillai on the global map. Whether you're in the center of Elampillai or near the surrounding weaving villages, we're here to visit your facility and discuss your growth.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Map & Location */}
                <section className="py-16 md:py-24 bg-background">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12">Visit Our Elampillai Office</h2>
                        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31260.444743209593!2d78.0019672807354!3d11.583002636283187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf0c57659560f%3A0xe67c945112108cfd!2sElampillai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1704193500000!5m2!1sen!2sin"
                                width="100%"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-primary text-primary-foreground text-center">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="font-heading font-bold text-3xl md:text-5xl mb-8">
                            Grow Your Textile Business Online
                        </h2>
                        <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                            Join the hundreds of Elampillai manufacturers who are reaching new markets every day. It's time for your digital transformation.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a href="https://wa.me/919500750704" target="_blank" rel="noopener noreferrer">
                                <Button size="xl" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                                    <WhatsAppIcon className="w-5 h-5 mr-2" />
                                    Chat on WhatsApp
                                </Button>
                            </a>
                            <a href="tel:+919500750704">
                                <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10">
                                    <Phone className="w-5 h-5 mr-2" />
                                    Call Agent
                                </Button>
                            </a>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default ElampillaiLocation;
