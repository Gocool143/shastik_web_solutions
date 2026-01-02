import { Helmet } from "react-helmet-async";

const LocalBusinessSchema = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "WebDesignService",
        "@id": "https://shastikweb.com/#website-development-agency",
        "name": "Shastik Web Solutions",
        "url": "https://shastikweb.com",
        "logo": "https://shastikweb.com/logo.png",
        "image": "https://shastikweb.com/og-image.jpg",
        "description": "Professional website development agency based in Elampillai, Salem. Specializing in e-commerce, product catalogs, and custom business websites across Tamil Nadu.",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Elampillai",
            "addressLocality": "Salem",
            "addressRegion": "Tamil Nadu",
            "postalCode": "637502",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "11.5833",
            "longitude": "78.0167"
        },
        "telephone": "+919500750704",
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:00",
                "closes": "21:00"
            }
        ],
        "sameAs": [
            "https://shastikfashion.vercel.app/",
            "https://mothergreencare.in/"
        ],
        "priceRange": "₹₹",
        "areaServed": [
            {
                "@type": "City",
                "name": "Salem"
            },
            {
                "@type": "City",
                "name": "Elampillai"
            },
            {
                "@type": "State",
                "name": "Tamil Nadu"
            }
        ],
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5",
            "reviewCount": "24"
        }
    };

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

export default LocalBusinessSchema;
