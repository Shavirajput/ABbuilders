import { Link } from "react-router-dom";
import { Shield, Clock, Eye, Layers, Star, ChevronRight, Building2, Home as HomeIcon, Paintbrush, Wrench, ClipboardCheck, ArrowRight, CheckCircle2, Quote, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/project-multistory.jpg";
import residentialImg from "@/assets/project-house-1.jpg";
import commercialImg from "@/assets/project-commercial-1.jpg";
import interiorImg from "@/assets/project-interior-hall.jpg";
import renovationImg from "@/assets/project-interior-room.jpg";
import projectMgmtImg from "@/assets/project-construction-3.jpg";
import aboutTeamImg from "@/assets/project-residential-new.jpg";

const pillars = [
{ icon: Shield, title: "Quality Construction", desc: "Premium materials and expert craftsmanship in every project we deliver." },
{ icon: Clock, title: "Timely Delivery", desc: "On-schedule completion with milestone-based tracking and regular updates." },
{ icon: Eye, title: "Transparent Communication", desc: "Clear cost breakdowns and progress reports at every stage of your project." },
{ icon: Layers, title: "End-to-End Solutions", desc: "From design to interiors, we handle everything under one roof." }];


const services = [
{ icon: HomeIcon, title: "Residential Construction", desc: "Apartments, villas, and independent homes built to perfection.", path: "/services/residential", img: residentialImg },
{ icon: Building2, title: "Commercial Construction", desc: "Modern office spaces and retail developments.", path: "/services/commercial", img: commercialImg },
{ icon: Paintbrush, title: "Interior Fit-Outs", desc: "Custom carpentry, modular interiors, turnkey solutions.", path: "/services/interior-fitouts", img: interiorImg },
{ icon: Wrench, title: "Renovations & Refurbishments", desc: "Transform your existing spaces with modern upgrades.", path: "/services/renovations", img: renovationImg },
{ icon: ClipboardCheck, title: "Project Management & QA", desc: "Site supervision, safety compliance, and consultancy.", path: "/services/project-management", img: projectMgmtImg }];


const process = [
{ step: "01", title: "Discover", desc: "Understanding your vision, requirements, and budget." },
{ step: "02", title: "Design", desc: "Creating detailed plans and architectural designs." },
{ step: "03", title: "Approve", desc: "Review, finalize, and approve the project blueprint." },
{ step: "04", title: "Build", desc: "Expert construction with regular progress updates." },
{ step: "05", title: "Handover", desc: "Quality checks and seamless project delivery." }];


const testimonials = [
{ name: "Rajesh Kumar", text: "AB Builders delivered our dream home on time and within budget. The quality of construction and attention to detail exceeded our expectations. Highly recommend!", type: "Villa Project, Whitefield", rating: 5 },
{ name: "Priya Sharma", text: "Professional team with excellent interior work. They transformed our office space beautifully. The project management was seamless from start to finish.", type: "Office Interior, MG Road", rating: 5 },
{ name: "Arun Prakash", text: "From planning to handover, the entire process was smooth and transparent. AB Builders truly stands behind their promise of quality and timely delivery.", type: "Apartment, HSR Layout", rating: 5 }];


const faqs = [
{ q: "How long does a typical residential project take?", a: "A typical residential project takes 8-14 months depending on the size and complexity. We provide detailed timelines during the planning phase and keep you updated with weekly progress reports." },
{ q: "What areas do you serve?", a: "We primarily serve Bengaluru, Tamil Nadu, and surrounding regions across South India. Contact us for projects in other locations – we're expanding our reach." },
{ q: "Do you handle interior design as well?", a: "Yes! We offer complete interior fit-out services including custom carpentry, modular kitchens, wardrobes, false ceilings, and turnkey interior solutions." },
{ q: "What is your pricing model?", a: "We offer transparent, competitive pricing with clear breakdowns. No hidden charges – get a free consultation and detailed estimate before you commit." },
{ q: "Do you provide project management services?", a: "Absolutely. We offer end-to-end project management including site supervision, quality assurance, safety compliance, and third-party audits." }];


const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center">
        <img src={heroImg} alt="AB Builders Construction" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
        <div className="container mx-auto px-4 relative z-10 pt-32 pb-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground border border-accent/30 px-4 py-1.5 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Trusted Builders in Bengaluru & Tamil Nadu
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-[1.1] mb-6">
              Building Tomorrow's <br />Homes, <span className="text-accent">Today</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 leading-relaxed max-w-xl">
              Quality construction, transparent processes, and timely delivery across Bengaluru and Tamil Nadu. Your dream space, built with integrity.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all hover:shadow-xl hover:shadow-accent/25 inline-flex items-center gap-2 text-base">
                Get a Free Consultation <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/gallery" className="border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-all backdrop-blur-sm text-base">
                View Our Projects
              </Link>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/50">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>
      {/* About Us (inserted after hero) */}
      <section className="py-20 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">About AB Builders</h2>
              <p className="text-lg text-muted-foreground mb-6">AB Builders is a Bengaluru-based construction and interiors firm delivering high-quality residential and commercial projects across South India. We focus on transparent communication, reliable timelines, and exceptional craftsmanship to bring your vision to life.</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-accent mt-2" />
                  <span className="text-foreground">End-to-end project delivery from design to handover</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-accent mt-2" />
                  <span className="text-foreground">Dedicated project managers and transparent billing</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-accent mt-2" />
                  <span className="text-foreground">Quality materials, skilled craftsmen, and timely delivery</span>
                </li>
              </ul>
              <div className="mt-8 flex gap-4">
                <Link to="/about" className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all">Learn More</Link>
                <Link to="/contact" className="border border-border px-6 py-3 rounded-lg font-semibold">Contact Us</Link>
              </div>
            </div>
            <div className="h-[420px] overflow-hidden rounded-2xl shadow-lg">
              <img alt="AB Builders team" className="w-full h-full object-cover" src={aboutTeamImg} />
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Foundation</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-4">Why AB Builders?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Our core values that drive every project we undertake, ensuring excellence at every step.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {pillars.map((p, i) =>
            <div key={p.title} className="group bg-card rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-border hover:border-accent/20 hover:-translate-y-1" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                  <p.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-bold text-lg mb-3 text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, hsl(var(--accent)) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--accent)) 0%, transparent 50%)" }} />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
            { val: "12+", label: "Years of Experience" },
            { val: "60+", label: "Projects Completed" },
            { val: "4.9", label: "Google Rating", icon: true },
            { val: "100%", label: "Client Satisfaction" }].
            map((s) =>
            <div key={s.label}>
                <div className="text-4xl md:text-5xl font-display font-bold text-accent mb-2 flex items-center justify-center gap-1">
                  {s.val} {s.icon && <Star className="h-6 w-6 fill-accent text-accent" />}
                </div>
                <div className="text-primary-foreground/70 font-medium text-sm">{s.label}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">What We Do</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Comprehensive construction and interior solutions tailored to your needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((s) =>
            <Link key={s.path} to={s.path} className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <s.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-bold text-lg text-foreground group-hover:text-accent transition-colors">{s.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
                  <span className="text-sm font-semibold text-accent inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">How We Work</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-4">Our Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">A streamlined approach from concept to completion.</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-accent/10 via-accent/30 to-accent/10" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
              {process.map((p) =>
              <div key={p.step} className="text-center relative group">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent/80 text-accent-foreground flex items-center justify-center mx-auto mb-5 text-xl font-bold shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                    {p.step}
                  </div>
                  <h3 className="font-bold text-foreground mb-2 text-lg">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Testimonials</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mt-3 mb-4">What Our Clients Say</h2>
            <p className="text-primary-foreground/60 max-w-2xl mx-auto text-lg">Real reviews from satisfied customers across Bengaluru.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) =>
            <div key={i} className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 hover:border-accent/30 transition-colors">
                <Quote className="h-8 w-8 text-accent/40 mb-4" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) =>
                <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                )}
                </div>
                <p className="text-primary-foreground/80 text-sm mb-6 leading-relaxed italic">"{t.text}"</p>
                <div className="border-t border-primary-foreground/10 pt-4">
                  <div className="font-semibold text-primary-foreground">{t.name}</div>
                  <div className="text-xs text-primary-foreground/50 mt-0.5">{t.type}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            <div>
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Edge</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-8">Why Choose AB Builders?</h2>
              <div className="space-y-4">
                {["12+ years of industry experience in South India", "On-time delivery track record with milestone billing", "Competitive pricing with transparent cost breakdowns", "Local expertise across Bengaluru & Tamil Nadu", "Dedicated project managers for every project", "Premium materials and skilled craftsmen"].map((item) =>
                <div key={item} className="flex items-start gap-4 group">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-accent/20 transition-colors">
                      <CheckCircle2 className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="h-[480px] overflow-hidden rounded-2xl shadow-2xl">
                <img src={projectMgmtImg} alt="Our team at work" className="w-full h-full object-cover object-center" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-display font-bold">60+</div>
                <div className="text-sm font-medium">Projects Delivered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 lg:py-28 bg-secondary/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Everything you need to know about working with us.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) =>
            <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-5 bg-card shadow-sm hover:shadow-md transition-shadow">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            )}
          </Accordion>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/85" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">Have a Project in Mind?</h2>
          <p className="text-primary-foreground/70 mb-10 max-w-xl mx-auto text-lg">Get a free consultation and detailed estimate for your construction or interior project.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-accent text-accent-foreground px-10 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all hover:shadow-xl hover:shadow-accent/25 inline-flex items-center gap-2 text-base">
              Contact Us Today <ArrowRight className="h-5 w-5" />
            </Link>
            <a href="tel:+919035820966" className="border-2 border-primary-foreground/30 text-primary-foreground px-10 py-4 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-all inline-flex items-center gap-2 text-base">
              <Phone className="h-5 w-5" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </Layout>);

};

export default Index;