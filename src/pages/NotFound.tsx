import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Shastik Web Solutions</title>
        <meta name="description" content="The page you're looking for doesn't exist. Return to Shastik Web Solutions homepage." />
      </Helmet>

      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mb-8">
            <div className="w-24 h-24 rounded-full gradient-hero mx-auto flex items-center justify-center mb-6">
              <span className="text-5xl font-heading font-bold text-primary-foreground">404</span>
            </div>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-4">
              Page Not Found
            </h1>
            <p className="text-muted-foreground">
              Sorry, the page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button variant="default" size="lg">
                <Home className="w-4 h-4" />
                Go Home
              </Button>
            </Link>
            <Button variant="outline" size="lg" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
