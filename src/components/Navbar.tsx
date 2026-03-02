import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const services = [
  { name: "Residential Construction", path: "/services/residential" },
  { name: "Commercial Construction", path: "/services/commercial" },
  { name: "Interior Fit-Outs", path: "/services/interior-fitouts" },
  { name: "Renovations & Refurbishments", path: "/services/renovations" },
  { name: "Project Management & QA", path: "/services/project-management" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const isHome = location.pathname === "/";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || !isHome ? "bg-background shadow-lg border-b border-border" : "bg-transparent"}`}>
      {/* Top bar */}
      <div className={`transition-all duration-300 ${scrolled || !isHome ? "h-0 overflow-hidden opacity-0" : "bg-primary/90 text-primary-foreground"}`}>
        <div className="container mx-auto px-4 flex items-center justify-between h-10 text-xs">
          <div className="flex items-center gap-4">
            <a href="tel:+919035820966" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Phone className="h-3 w-3" /> +91 90358 20966
            </a>
          </div>
          <span className="hidden sm:block">RB Layout, Bengaluru, Karnataka 560083</span>
        </div>
      </div>

      <div className="container mx-auto px-4 flex items-center justify-between h-16 lg:h-20">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="AB Builders Logo" className="h-11 lg:h-14 w-auto rounded-sm" />
          <div className={`hidden sm:block transition-colors ${scrolled || !isHome ? "text-foreground" : "text-primary-foreground"}`}>
            <div className="font-display font-bold text-lg leading-tight">AB Builders</div>
            <div className="text-[10px] tracking-widest uppercase opacity-70">Construction & Interiors</div>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-0.5">
          {[
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ].map((l) => (
            <Link key={l.path} to={l.path} className={`px-4 py-2 text-sm font-medium rounded-md transition-all relative ${isActive(l.path) ? "text-accent" : `${scrolled || !isHome ? "text-foreground" : "text-primary-foreground"} hover:text-accent`}`}>
              {l.name}
              {isActive(l.path) && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-accent rounded-full" />}
            </Link>
          ))}

          <div className="relative group">
            <button className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-1 ${location.pathname.startsWith("/services") ? "text-accent" : `${scrolled || !isHome ? "text-foreground" : "text-primary-foreground"} hover:text-accent`}`}>
              Services <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
              <div className="bg-popover border border-border rounded-xl shadow-2xl py-2 min-w-[280px] overflow-hidden">
                {services.map((s) => (
                  <Link key={s.path} to={s.path} className={`block px-5 py-3 text-sm transition-all ${isActive(s.path) ? "text-accent bg-accent/5 border-l-2 border-accent" : "text-foreground hover:bg-secondary hover:text-accent hover:pl-6"}`}>
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {[
            { name: "Gallery", path: "/gallery" },
            { name: "Contact Us", path: "/contact" },
          ].map((l) => (
            <Link key={l.path} to={l.path} className={`px-4 py-2 text-sm font-medium rounded-md transition-all relative ${isActive(l.path) ? "text-accent" : `${scrolled || !isHome ? "text-foreground" : "text-primary-foreground"} hover:text-accent`}`}>
              {l.name}
              {isActive(l.path) && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-accent rounded-full" />}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+919035820966" className={`text-sm font-medium flex items-center gap-2 ${scrolled || !isHome ? "text-foreground" : "text-primary-foreground"}`}>
            <Phone className="h-4 w-4 text-accent" /> +91 90358 20966
          </a>
          <Link to="/contact" className="bg-accent text-accent-foreground px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-accent/90 transition-all hover:shadow-lg hover:shadow-accent/20">
            Free Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className={`lg:hidden p-2 ${scrolled || !isHome ? "text-foreground" : "text-primary-foreground"}`}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border shadow-xl absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <Link to="/" onClick={() => setOpen(false)} className={`block py-3 px-3 text-sm font-medium rounded-lg transition-colors ${isActive("/") ? "text-accent bg-accent/5" : "text-foreground hover:bg-secondary"}`}>Home</Link>
            <Link to="/about" onClick={() => setOpen(false)} className={`block py-3 px-3 text-sm font-medium rounded-lg transition-colors ${isActive("/about") ? "text-accent bg-accent/5" : "text-foreground hover:bg-secondary"}`}>About Us</Link>
            <div>
              <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between w-full py-3 px-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg">
                Services <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="ml-3 border-l-2 border-accent/20 pl-3 space-y-0.5 mt-1">
                  {services.map((s) => (
                    <Link key={s.path} to={s.path} onClick={() => { setOpen(false); setServicesOpen(false); }} className={`block py-2.5 px-3 text-sm rounded-lg transition-colors ${isActive(s.path) ? "text-accent bg-accent/5" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/gallery" onClick={() => setOpen(false)} className={`block py-3 px-3 text-sm font-medium rounded-lg transition-colors ${isActive("/gallery") ? "text-accent bg-accent/5" : "text-foreground hover:bg-secondary"}`}>Gallery</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className={`block py-3 px-3 text-sm font-medium rounded-lg transition-colors ${isActive("/contact") ? "text-accent bg-accent/5" : "text-foreground hover:bg-secondary"}`}>Contact Us</Link>
            <div className="pt-3 space-y-2">
              <a href="tel:+919035820966" className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-foreground border border-border rounded-lg">
                <Phone className="h-4 w-4 text-accent" /> +91 90358 20966
              </a>
              <Link to="/contact" onClick={() => setOpen(false)} className="block text-center bg-accent text-accent-foreground px-6 py-3 rounded-lg text-sm font-semibold">
                Get a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
