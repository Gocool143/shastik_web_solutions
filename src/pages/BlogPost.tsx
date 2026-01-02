import { useParams, Link } from "react-router-dom";
import tnBusinessBanner from "@/assets/tamil_nadu_business_banner.png";
import { Helmet } from "react-helmet-async";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";

const postsData = {
    "why-salem-businesses-need-professional-website": {
        title: "Why businesses in Salem need a professional website",
        author: "Shastik Team",
        date: "Jan 02, 2026",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
        content: (
            <div className="space-y-6">
                <p className="text-xl leading-relaxed">Salem is no longer just a city of silks and steel; it is rapidly becoming a digital marketplace. With the rise of internet accessibility, local consumers are shifting their buying habits.</p>
                <h2 className="text-2xl font-bold text-foreground">1. Building Credibility in the Local Market</h2>
                <p>When someone searches for a 'doctor in Salem' or 'furniture shop in Salem', they expect to find professional websites. Businesses that only exist on social media are often viewed with skepticism compared to those with a professional domain and website.</p>
                <h2 className="text-2xl font-bold text-foreground">2. Showcasing Products to Salem Suburban Areas</h2>
                <p>A website allows you to reach customers in Omalur, Mettur, and Attur without them needing to travel to the city center. You can showcase your inventory, prices, and quality through high-quality galleries.</p>
                <h2 className="text-2xl font-bold text-foreground">3. Standing Out from Competitors</h2>
                <p>While many businesses in Salem are still catching up, having a professional, fast-loading website gives you a massive first-mover advantage. It allows you to rank on the first page of Google specifically for Salem-based searches.</p>
                <p className="border-l-4 border-primary pl-4 italic bg-muted/50 py-4">"Investing in a website is not an expense; it's a seed you plant for your business's future growth in Salem."</p>
            </div>
        )
    },
    "how-elampillai-textile-businesses-grow-online": {
        title: "How Elampillai textile businesses can grow online",
        author: "Marketing Expert",
        date: "Dec 28, 2025",
        image: "https://www.unitedsol.net/wp-content/uploads/2022/07/Tips-to-Grow-Your-Business-Online.jpg",
        content: (
            <div className="space-y-6">
                <p className="text-xl leading-relaxed">Elampillai sarees are famous nationwide, yet many manufacturers are limited by traditional wholesale methods. Digital transformation is the key to unlocking higher margins.</p>
                <h2 className="text-2xl font-bold text-foreground">1. From WhatsApp Groups to Managed Catalogs</h2>
                <p>Stop sending hundreds of images on WhatsApp that clutter your buyers' phones. A managed product catalog website lets buyers filter by material, color, and price, leading to a much better buying experience.</p>
                <h2 className="text-2xl font-bold text-foreground">2. Reaching Global B2B Buyers</h2>
                <p>International buyers looking for authentic Elampillai weaves often search online. A multilingual, SEO-optimized website can put your Elampillai factory on the global map, attracting export orders.</p>
                <h2 className="text-2xl font-bold text-foreground">3. Direct-to-Consumer (D2C) Success</h2>
                <p>By selling directly to customers through an e-commerce platform, Elampillai manufacturers can earn much better profits than selling through multiple layers of middlemen.</p>
            </div>
        )
    },
    "website-benefits-for-small-businesses-tamil-nadu": {
        title: "Website benefits for small businesses in Tamil Nadu",
        author: "Business Analyst",
        date: "Dec 20, 2025",
        image: tnBusinessBanner,
        content: (
            <div className="space-y-6">
                <p className="text-xl leading-relaxed">Tamil Nadu has one of the highest numbers of small and medium enterprises (MSMEs) in India. However, many are still missing out on the digital revolution.</p>
                <h2 className="text-2xl font-bold text-foreground">Why Every MSME Needs Digital Presence</h2>
                <p>The government of Tamil Nadu and the central government are increasingly pushing for digital governance and trade. Having a professional website makes your business eligible for more tenders and listings.</p>
                <h2 className="text-2xl font-bold text-foreground">Cost-Effective Marketing</h2>
                <p>Traditional advertising in local newspapers or flyers is expensive and short-lived. A website is a one-time investment that provides continuous marketing 24/7 across the entire state.</p>
            </div>
        )
    }
};

const BlogPost = () => {
    const { postId } = useParams();
    const post = postsData[postId as keyof typeof postsData];

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                    <Link to="/blog">
                        <Button variant="default">Back to Blog</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>{post.title} | Shastik Web Solutions Blog</title>
                <meta name="description" content={post.title} />
            </Helmet>

            <main className="py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mb-8 font-medium">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Blog
                        </Link>

                        <img src={post.image} alt={post.title} className="w-full aspect-[21/9] object-cover rounded-3xl mb-10 shadow-xl" />

                        <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                            <span className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-2">
                                <User className="w-4 h-4" />
                                {post.author}
                            </span>
                        </div>

                        <h1 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-8 leading-tight">
                            {post.title}
                        </h1>

                        <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                            {post.content}
                        </div>

                        <div className="mt-16 pt-10 border-t border-border">
                            <div className="bg-muted/50 rounded-2xl p-8 text-center text-foreground">
                                <h3 className="font-heading font-bold text-2xl mb-4">Ready to take your business online?</h3>
                                <p className="text-muted-foreground mb-8">Discuss your project with our expert developers from Salem & Elampillai.</p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <a href="https://wa.me/919500750704" target="_blank" rel="noopener noreferrer">
                                        <Button variant="whatsapp" size="lg">
                                            Start Your Project
                                        </Button>
                                    </a>
                                    <a href="tel:+919500750704">
                                        <Button variant="outline" size="lg">Call for Consultation</Button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default BlogPost;
