import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Home, Building2, Paintbrush, Wrench, ClipboardCheck, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import residentialImg from "@/assets/residential.jpg";
import commercialImg from "@/assets/commercial.jpg";
import interiorImg from "@/assets/interior.jpg";
import renovationImg from "@/assets/renovation.jpg";
import projectMgmtImg from "@/assets/project-mgmt.jpg";

const serviceData: Record<string, { icon: any; title: string; subtitle: string; description: string; features: string[]; highlights: string[]; img: string }> = {
  residential: {
    icon: Home, img: residentialImg,
    title: "Residential Construction",
    subtitle: "Apartments, Villas & Independent Homes",
    description: "We build dream homes with meticulous attention to quality, design, and functionality. From luxury villas to modern apartments, our residential projects are crafted to provide comfort, security, and lasting value for families across Bengaluru and Tamil Nadu.",
    features: ["Custom home design & architecture", "Apartment complexes & gated communities", "Luxury villas & independent homes", "Duplex & row houses", "Sustainable building practices", "Smart home integration options"],
    highlights: ["Premium materials sourced from trusted suppliers", "Vastu-compliant designs available on request", "3D visualization before construction begins", "Transparent milestone-based billing"],
  },
  commercial: {
    icon: Building2, img: commercialImg,
    title: "Commercial Construction",
    subtitle: "Office Spaces & Retail Developments",
    description: "We create modern commercial spaces designed for productivity and growth. Our commercial construction services cover office buildings, retail outlets, warehouses, and mixed-use developments built to the highest standards.",
    features: ["Office buildings & tech parks", "Retail spaces & showrooms", "Warehouse & industrial facilities", "Mixed-use developments", "Green building certifications", "Fire safety compliant designs"],
    highlights: ["Designed for optimal space utilization", "Compliant with all commercial building codes", "Energy-efficient MEP systems", "Post-construction maintenance support"],
  },
  "interior-fitouts": {
    icon: Paintbrush, img: interiorImg,
    title: "Interior Fit-Outs",
    subtitle: "Custom Carpentry, Modular Interiors & Turnkey Solutions",
    description: "Transform your spaces with our comprehensive interior fit-out services. From custom carpentry to modular kitchens, we deliver turnkey interior solutions that blend aesthetics with functionality.",
    features: ["Modular kitchens & wardrobes", "Custom carpentry & woodwork", "False ceiling & lighting design", "Flooring & wall treatments", "Bathroom & kitchen remodeling", "Complete turnkey interiors"],
    highlights: ["Factory-finished modular components", "Wide range of material & finish options", "10-year warranty on modular elements", "Free design consultation included"],
  },
  renovations: {
    icon: Wrench, img: renovationImg,
    title: "Renovations & Refurbishments",
    subtitle: "Breathe New Life into Existing Spaces",
    description: "Whether it's a home makeover or a commercial space upgrade, our renovation services bring fresh energy to existing structures. We handle structural changes, cosmetic upgrades, and complete refurbishments with minimal disruption.",
    features: ["Structural renovations & extensions", "Kitchen & bathroom remodeling", "Facade & exterior upgrades", "Electrical & plumbing overhauls", "Painting & finishing work", "Space reconfiguration & layout changes"],
    highlights: ["Minimal disruption to your daily life", "Phased renovation options available", "Budget-friendly upgrade packages", "Before & after documentation provided"],
  },
  "project-management": {
    icon: ClipboardCheck, img: projectMgmtImg,
    title: "Project Management & Quality Assurance",
    subtitle: "Site Supervision, Safety Compliance & Consultancy",
    description: "Our project management team ensures your project runs smoothly from start to finish. We provide expert site supervision, quality checks, safety compliance, and professional consultancy services.",
    features: ["End-to-end project management", "Site supervision & daily monitoring", "Quality control & assurance audits", "Safety compliance management", "Feasibility studies & reports", "Cost estimation & timeline planning"],
    highlights: ["Dedicated project manager assigned to you", "Weekly progress reports with site photos", "Third-party quality audits on request", "Risk assessment & mitigation planning"],
  },
};

const ServicePage = () => {
  const { slug } = useParams();
  const data = serviceData[slug || ""];

  if (!data) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-3xl font-display font-bold text-foreground mb-3">Service Not Found</h1>
            <p className="text-muted-foreground mb-6">The service you're looking for doesn't exist.</p>
            <Link to="/" className="text-accent font-semibold hover:underline">Back to Home</Link>
          </div>
        </div>
      </Layout>
    );
  }

  const Icon = data.icon;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32">
        <img src={data.img} alt={data.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70" />
        <div className="container mx-auto px-4 relative z-10 pt-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
              <Icon className="h-7 w-7 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-4 leading-tight">{data.title}</h1>
            <p className="text-xl text-primary-foreground/70">{data.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto">
            <div className="lg:col-span-2">
              <p className="text-muted-foreground leading-relaxed text-lg mb-12">{data.description}</p>

              <h2 className="text-2xl font-display font-bold text-foreground mb-8">What We Offer</h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-14">
                {data.features.map((f) => (
                  <div key={f} className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground">{f}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground mb-8">Key Highlights</h2>
              <div className="space-y-4">
                {data.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-4 bg-secondary/50 rounded-xl p-5 border border-border">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-foreground">{h}</span>
                  </div>
                ))}
              </div>

              {/* Service image */}
              <div className="mt-14 rounded-2xl overflow-hidden shadow-lg">
                <img src={data.img} alt={data.title} className="w-full aspect-video object-cover" />
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-secondary/50 rounded-2xl p-6 lg:p-8 sticky top-28 border border-border">
                <h3 className="font-display font-bold text-lg text-foreground mb-6">All Services</h3>
                <div className="space-y-1.5">
                  {Object.entries(serviceData).map(([key, s]) => (
                    <Link key={key} to={`/services/${key}`} className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${slug === key ? "bg-accent text-accent-foreground shadow-md shadow-accent/20" : "text-foreground hover:bg-card hover:text-accent"}`}>
                      {s.title}
                    </Link>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-border space-y-3">
                  <Link to="/contact" className="w-full bg-accent text-accent-foreground px-6 py-3.5 rounded-xl font-semibold hover:bg-accent/90 transition-all inline-flex items-center justify-center gap-2 shadow-lg shadow-accent/20">
                    Get a Quote <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href="tel:+919035820966" className="w-full border border-border text-foreground px-6 py-3.5 rounded-xl font-semibold hover:bg-card transition-colors flex items-center justify-center gap-2">
                    <Phone className="h-4 w-4 text-accent" /> Call Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <img src={data.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/85" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6">Ready to Start Your Project?</h2>
          <p className="text-primary-foreground/70 mb-10 max-w-xl mx-auto text-lg">Contact us today for a free consultation and detailed project estimate.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-accent text-accent-foreground px-10 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all hover:shadow-xl hover:shadow-accent/25 inline-flex items-center gap-2">
              Contact Us <ArrowRight className="h-5 w-5" />
            </Link>
            <a href="tel:+919035820966" className="border-2 border-primary-foreground/30 text-primary-foreground px-10 py-4 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-all inline-flex items-center gap-2">
              <Phone className="h-5 w-5" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicePage;
