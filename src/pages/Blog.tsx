import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import tnBusinessBanner from "@/assets/tamil_nadu_business_banner.png";

const blogPosts = [
    {
        id: "why-salem-businesses-need-professional-website",
        title: "Why businesses in Salem need a professional website",
        excerpt: "Discover why Salem businesses are moving online and how a professional website can increase your local reach and customer trust.",
        date: "Jan 02, 2026",
        author: "Shastik Team",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    },
    {
        id: "how-elampillai-textile-businesses-grow-online",
        title: "How Elampillai textile businesses can grow online",
        excerpt: "Learn the secrets of digitizing your traditional textile business in Elampillai. From digital catalogs to worldwide shipping.",
        date: "Dec 28, 2025",
        author: "Marketing Expert",
        image: "https://www.unitedsol.net/wp-content/uploads/2022/07/Tips-to-Grow-Your-Business-Online.jpg",
    },
    {
        id: "website-benefits-for-small-businesses-tamil-nadu",
        title: "Website benefits for small businesses in Tamil Nadu",
        excerpt: "Exploring the massive opportunities for small scale industries in Tamil Nadu to scale using modern web technology.",
        date: "Dec 20, 2025",
        author: "Business Analyst",
        image: tnBusinessBanner,
    },
];

const Blog = () => {
    return (
        <>
            <Helmet>
                <title>Blog - Website Development Tips & Local SEM | Shastik Web Solutions</title>
                <meta
                    name="description"
                    content="Insights and tips for businesses in Salem and Elampillai. Learn about website development, digital marketing, and growing your local business online."
                />
            </Helmet>

            <main className="py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
                            Local SEO & Business Insights
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Expert advice on website development and digital growth for entrepreneurs in Tamil Nadu.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <article key={post.id} className="bg-card rounded-2xl overflow-hidden border border-border flex flex-col hover:shadow-card-hover transition-all duration-300">
                                <div className="aspect-video overflow-hidden">
                                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {post.date}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <User className="w-3 h-3" />
                                            {post.author}
                                        </span>
                                    </div>
                                    <h2 className="font-heading font-bold text-xl mb-3 hover:text-primary transition-colors">
                                        <Link to={`/blog/${post.id}`}>{post.title}</Link>
                                    </h2>
                                    <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto">
                                        <Link to={`/blog/${post.id}`}>
                                            <Button variant="link" className="px-0 text-primary font-bold">
                                                Read More
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </main>
        </>
    );
};

export default Blog;
