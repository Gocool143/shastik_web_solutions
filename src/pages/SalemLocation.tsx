import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Phone, CheckCircle2, MapPin, Star, Laptop, Search, Rocket } from "lucide-react";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";

const SalemLocation = () => {
    return (
        <>
            <Helmet>
                <title>Professional Website Development in Salem | Web Designer Salem</title>
                <meta
                    name="description"
                    content="Best website development company in Salem. We build professional, SEO-friendly, and mobile-responsive websites for businesses in Salem, Tamil Nadu. Get a free quote today!"
                />
                <meta
                    name="keywords"
                    content="website development in salem, web designer in salem, best web design company salem, ecommerce website development salem"
                />
                <link rel="canonical" href="https://shastikweb.com/website-development-in-salem" />
            </Helmet>
            <LocalBusinessSchema />

            <main>
                {/* Hero Section */}
                <section className="gradient-hero py-20 md:py-32">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="font-heading font-bold text-4xl md:text-6xl text-primary-foreground mb-6">
                            Expert Website Development in Salem
                        </h1>
                        <p className="text-primary-foreground/90 text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
                            Transform your business with a high-performance website designed by Salem's leading web agency. We help local businesses dominate the digital landscape.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="https://wa.me/919500750704" target="_blank" rel="noopener noreferrer">
                                <Button variant="whatsapp" size="xl">
                                    <WhatsAppIcon className="w-5 h-5" />
                                    Free Consultation
                                </Button>
                            </a>
                            <a href="tel:+919500750704">
                                <Button variant="heroOutline" size="xl">
                                    <Phone className="w-5 h-5" />
                                    Call Now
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
                                Why Your Salem Business Needs a Professional Website
                            </h2>
                            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    In the rapidly growing city of Salem, Tamil Nadu, having a digital presence is no longer an option—it's a necessity. Whether you own a textile showroom in Shevapet, a manufacturing unit in Steel Plant area, or a modern multi-specialty clinic near New Bus Stand, your customers are searching for you online.
                                </p>
                                <p>
                                    At <strong>Shastik Web Solutions</strong>, we specialize in providing cutting-edge website development in Salem. Our team understands the local market dynamics and knows exactly what Salem business owners need to succeed in the digital age. A professional website acts as your 24/7 salesman, showcasing your products and services to potential clients across Tamil Nadu and beyond.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services for Salem */}
                <section className="py-16 md:py-24 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-foreground mb-16">
                            Our Web Design Services in Salem
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: "Static Business Websites",
                                    desc: "Ideal for local shops and small businesses in Salem looking for an affordable online presence.",
                                    icon: Laptop
                                },
                                {
                                    title: "E-commerce Solutions",
                                    desc: "Perfect for Salem textile manufacturers and retail shops to sell products online with secure payment gateways.",
                                    icon: Search
                                },
                                {
                                    title: "SEO-Optimized Portals",
                                    desc: "We build websites that rank on the first page of Google to ensure your Salem business gets discovered.",
                                    icon: Rocket
                                }
                            ].map((service, i) => (
                                <div key={i} className="bg-card p-8 rounded-2xl shadow-card border border-border">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                                        <service.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="font-heading font-bold text-xl mb-4">{service.title}</h3>
                                    <p className="text-muted-foreground">{service.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Local Expertise Area Section */}
                <section className="py-16 md:py-24 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
                                    Serving Every Corner of Salem
                                </h2>
                                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                    We are proud to be a homegrown web agency. Our services are available throughout Salem city and its suburban regions. We have worked with clients from varied sectors across:
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        "New Bus Stand Area", "Five Roads", "Fairlands", "Meyyanur",
                                        "Shevapet", "Kugai", "Ammapet", "Suramangalam",
                                        "Steel Plant", "Kandampatti", "Seelanaickenpatti", "Gugai"
                                    ].map((area) => (
                                        <div key={area} className="flex items-center gap-2 text-foreground/80">
                                            <CheckCircle2 className="w-5 h-5 text-primary" />
                                            <span>{area}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125032.54877394867!2d78.07727409249764!3d11.67323678761271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf1bb59411e47%3A0x392e3efc33c9022c!2sSalem%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1704193300000!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen={true}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Content Section - Detailed Text for SEO */}
                <section className="py-16 md:py-24 bg-muted/10">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto prose prose-blue lg:prose-lg">
                            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8">
                                The Shastik Strategy: Building the Best Websites in Salem
                            </h2>
                            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    When you look for a <strong>web designer in Salem</strong>, you want someone who doesn't just code but understands business growth. At Shastik, we follow a meticulous process to ensure your investment yields high returns. Our development process starts with a deep dive into your business niche.
                                </p>
                                <h3 className="text-foreground font-bold text-2xl mt-8">1. User-Centric Design</h3>
                                <p>
                                    Most visitors to your website will be using mobile devices. Hence, our mobile-first approach ensures that whether a customer is browsing your site while commuting near the Salem Junction or at a cafe in Fairlands, the experience is seamless. We focus on fast loading times and intuitive navigation.
                                </p>
                                <h3 className="text-foreground font-bold text-2xl mt-8">2. Local SEO Optimization</h3>
                                <p>
                                    A beautiful website is useless if no one can find it. As experts in <strong>local SEO Salem</strong>, we integrate your business location keywords organically. We help you set up and optimize your Google Business Profile, ensuring that when someone searches for your service in Salem, you appear right at the top of the map pack.
                                </p>
                                <h3 className="text-foreground font-bold text-2xl mt-8">3. Conversion Focus</h3>
                                <p>
                                    We don't just aim for traffic; we aim for leads. Every website we build features prominent Call-to-Action (CTA) buttons, whether it's a direct WhatsApp chat for quick inquiries about your textile products or a booking form for your consulting services.
                                </p>
                                <p>
                                    Salem is the industrial hub of Tamil Nadu, and its businesses deserve world-class digital tools. From food processing industries to educational institutions, we've helped numerous local entrepreneurs broaden their horizons.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-16 md:py-24 bg-background border-t border-border">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto">
                            <h2 className="font-heading font-bold text-3xl md:text-4xl text-center mb-12">
                                Frequently Asked Questions
                            </h2>
                            <div className="space-y-8">
                                {[
                                    {
                                        q: "What is the cost of website development in Salem?",
                                        a: "Our basic business websites start from ₹9,999. However, the final cost depends on your specific requirements, such as the number of pages, e-commerce functionality, and custom features."
                                    },
                                    {
                                        q: "How long does it take to design a website?",
                                        a: "A standard business website typically takes 10-15 days. More complex e-commerce portals or custom applications might take 3-4 weeks from design to deployment."
                                    },
                                    {
                                        q: "Will my website be mobile-friendly and SEO optimized?",
                                        a: "Yes, absolutely! Every website we build is 100% mobile-responsive and comes with basic SEO setup. We ensure your site is fast and search-engine friendly right from day one."
                                    }
                                ].map((faq, i) => (
                                    <div key={i} className="bg-card p-6 rounded-xl border border-border">
                                        <h4 className="font-heading font-bold text-lg mb-3">{faq.q}</h4>
                                        <p className="text-muted-foreground">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-primary text-primary-foreground text-center">
                    <div className="container mx-auto px-4">
                        <h2 className="font-heading font-bold text-3xl md:text-5xl mb-8">
                            Want to Grow Your Salem Business?
                        </h2>
                        <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                            Don't let your competitors take your online customers. Start your digital journey with Salem's best web developers today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="https://wa.me/919500750704" target="_blank" rel="noopener noreferrer">
                                <Button size="xl" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                                    <WhatsAppIcon className="w-5 h-5 mr-2" />
                                    Chat on WhatsApp
                                </Button>
                            </a>
                            <a href="tel:+919500750704">
                                <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10">
                                    <Phone className="w-5 h-5 mr-2" />
                                    Call Now
                                </Button>
                            </a>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default SalemLocation;
