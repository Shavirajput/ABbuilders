import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-16 lg:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <img src={logo} alt="AB Builders" className="h-14 w-auto rounded" />
            <div>
              <div className="font-display font-bold text-lg">AB Builders</div>
              <div className="text-[10px] tracking-widest uppercase text-primary-foreground/50">Construction & Interiors</div>
            </div>
          </div>
          <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
            Building quality homes, commercial spaces, and interior solutions with reliability, transparency, and on-time delivery.
          </p>
          <div className="flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-primary-foreground/10 hover:bg-accent/20 rounded-lg flex items-center justify-center transition-colors">
                <Icon className="h-4 w-4 text-primary-foreground/70 hover:text-accent" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-lg mb-5">Quick Links</h4>
          <div className="space-y-3">
            {[{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }, { name: "Gallery", path: "/gallery" }, { name: "Contact Us", path: "/contact" }].map((l) => (
              <Link key={l.path} to={l.path} className="block text-sm text-primary-foreground/60 hover:text-accent transition-colors hover:translate-x-1 duration-200">{l.name}</Link>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-bold text-lg mb-5">Services</h4>
          <div className="space-y-3">
            {[
              { name: "Residential Construction", path: "/services/residential" },
              { name: "Commercial Construction", path: "/services/commercial" },
              { name: "Interior Fit-Outs", path: "/services/interior-fitouts" },
              { name: "Renovations", path: "/services/renovations" },
              { name: "Project Management", path: "/services/project-management" },
            ].map((s) => (
              <Link key={s.path} to={s.path} className="block text-sm text-primary-foreground/60 hover:text-accent transition-colors hover:translate-x-1 duration-200">{s.name}</Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-bold text-lg mb-5">Contact Us</h4>
          <div className="space-y-4">
            <a href="tel:+919035820966" className="flex items-center gap-3 text-sm text-primary-foreground/60 hover:text-accent transition-colors">
              <Phone className="h-4 w-4 shrink-0 text-accent" /> +91 90358 20966
            </a>
            <a href="mailto:info@abbuilders.in" className="flex items-center gap-3 text-sm text-primary-foreground/60 hover:text-accent transition-colors">
              <Mail className="h-4 w-4 shrink-0 text-accent" /> info@abbuilders.in
            </a>
            <div className="flex items-start gap-3 text-sm text-primary-foreground/60">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-accent" /> RB Layout, Bengaluru,<br/>Karnataka 560083
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/40">
        <span>© {new Date().getFullYear()} AB Builders. All rights reserved.</span>
        <span>Designed with ❤️ by Sivi Software</span>
      </div>
    </div>
  </footer>
);

export default Footer;
