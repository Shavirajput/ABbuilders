import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowRight, Phone, AlertCircle } from "lucide-react";
import Layout from "@/components/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl mx-auto">
            {/* 404 Large Display */}
            <div className="text-center mb-12">
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent/40 rounded-full blur-3xl opacity-20" />
                <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                  <AlertCircle className="w-24 h-24 text-accent animate-bounce" />
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <h1 className="text-7xl md:text-8xl font-display font-bold text-foreground">404</h1>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Page Not Found</h2>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  The page you're looking for doesn't exist. It may have been moved, deleted, or you might have followed an incorrect link.
                </p>
              </div>

              {/* Search hint */}
              <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 mb-10 inline-block">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Attempted path:</span> {location.pathname}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link 
                  to="/" 
                  className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all hover:shadow-xl hover:shadow-accent/25 inline-flex items-center justify-center gap-2 text-base"
                >
                  <Home className="h-5 w-5" />
                  Return to Home
                </Link>
                <Link 
                  to="/contact" 
                  className="border-2 border-foreground/20 text-foreground px-8 py-4 rounded-lg font-semibold hover:border-accent hover:bg-accent/5 transition-all inline-flex items-center justify-center gap-2 text-base"
                >
                  Get a Free Consultation
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Helpful Links Grid */}
            <div className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm">
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">What can we help you with?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link 
                  to="/services/residential" 
                  className="p-6 rounded-xl bg-secondary/50 hover:bg-secondary hover:border-accent/20 border border-border transition-all text-center group"
                >
                  <div className="text-3xl mb-3">🏠</div>
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">Residential</h4>
                  <p className="text-sm text-muted-foreground">Apartments, villas & homes</p>
                </Link>

                <Link 
                  to="/services/commercial" 
                  className="p-6 rounded-xl bg-secondary/50 hover:bg-secondary hover:border-accent/20 border border-border transition-all text-center group"
                >
                  <div className="text-3xl mb-3">🏢</div>
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">Commercial</h4>
                  <p className="text-sm text-muted-foreground">Office & retail spaces</p>
                </Link>

                <Link 
                  to="/gallery" 
                  className="p-6 rounded-xl bg-secondary/50 hover:bg-secondary hover:border-accent/20 border border-border transition-all text-center group"
                >
                  <div className="text-3xl mb-3">📸</div>
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">Gallery</h4>
                  <p className="text-sm text-muted-foreground">See our projects</p>
                </Link>

                <Link 
                  to="/services/interior-fitouts" 
                  className="p-6 rounded-xl bg-secondary/50 hover:bg-secondary hover:border-accent/20 border border-border transition-all text-center group"
                >
                  <div className="text-3xl mb-3">🎨</div>
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">Interiors</h4>
                  <p className="text-sm text-muted-foreground">Interior fit-outs</p>
                </Link>

                <Link 
                  to="/contact" 
                  className="p-6 rounded-xl bg-secondary/50 hover:bg-secondary hover:border-accent/20 border border-border transition-all text-center group"
                >
                  <div className="text-3xl mb-3">📧</div>
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">Contact</h4>
                  <p className="text-sm text-muted-foreground">Get in touch with us</p>
                </Link>

                <Link 
                  to="/about" 
                  className="p-6 rounded-xl bg-secondary/50 hover:bg-secondary hover:border-accent/20 border border-border transition-all text-center group"
                >
                  <div className="text-3xl mb-3">ℹ️</div>
                  <h4 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">About Us</h4>
                  <p className="text-sm text-muted-foreground">Learn about AB Builders</p>
                </Link>
              </div>
            </div>

            {/* Footer Help */}
            <div className="mt-16 text-center">
              <p className="text-muted-foreground mb-6">Still need help?</p>
              <a 
                href="tel:+919035820966" 
                className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-semibold text-lg"
              >
                <Phone className="h-5 w-5" />
                +91 90358 20966
              </a>
              <p className="text-sm text-muted-foreground mt-4">Call us anytime. We're here to help!</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
