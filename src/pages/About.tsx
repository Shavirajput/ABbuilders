import { Shield, Clock, Eye, Layers, Star, Target, Users, Award } from "lucide-react";
import Layout from "@/components/Layout";
import aboutTeamImg from "@/assets/about-team.jpg";
import heroImg from "@/assets/hero-construction.jpg";

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative py-24 lg:py-32">
      <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />
      <div className="container mx-auto px-4 text-center relative z-10 pt-10">
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Who We Are</span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mt-3 mb-5">About AB Builders</h1>
        <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">Trusted construction and interior solutions partner serving Bengaluru and beyond since 2012.</p>
      </div>
    </section>

    {/* Story */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-6">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
              AB Builders is a locally trusted construction and interior solutions partner serving Bengaluru and nearby regions. We specialize in residential and commercial projects, offering end-to-end services from initial feasibility and design to construction and interior fit-outs.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our emphasis on quality, safety, and open communication ensures projects are completed on time and to the client's satisfaction. With over 12 years of experience since 2012, we've built lasting relationships based on trust and excellence.
            </p>
          </div>
          <div className="relative">
            <img src={aboutTeamImg} alt="AB Builders Team" className="rounded-2xl shadow-2xl w-full" />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl hidden md:block">
               <div className="text-3xl font-display font-bold text-accent">12+</div>
               <div className="text-sm font-medium">Years Strong</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Mission/Vision */}
    <section className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Our Mission", desc: "Deliver exceptional construction projects with unwavering integrity, on-time delivery, and transparent communication." },
            { icon: Eye, title: "Our Vision", desc: "To become South India's most trusted construction partner, known for quality craftsmanship and customer satisfaction." },
            { icon: Award, title: "Our Values", desc: "Quality-first approach, complete transparency, customer satisfaction, and ethical business practices in everything we do." },
          ].map((item) => (
            <div key={item.title} className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl flex items-center justify-center mb-5">
                <item.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Pillars */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">What Drives Us</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">Our Core Pillars</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {[
            { icon: Shield, title: "Quality Construction", desc: "Premium materials and expert craftsmanship in every detail." },
            { icon: Clock, title: "Timely Delivery", desc: "Milestone-based tracking ensures on-time completion always." },
            { icon: Eye, title: "Transparency", desc: "Clear cost breakdowns and regular progress updates throughout." },
            { icon: Layers, title: "End-to-End Solutions", desc: "Design, construction, and interiors – all under one roof." },
          ].map((p) => (
            <div key={p.title} className="bg-card rounded-2xl p-8 text-center border border-border shadow-sm hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <p.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-foreground">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-16 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, hsl(var(--accent)) 0%, transparent 50%)" }} />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
             { val: "12+", label: "Years Experience" },
             { val: "60+", label: "Projects Completed" },
            { val: "4.9★", label: "Google Rating" },
            { val: "100%", label: "Client Satisfaction" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-display font-bold text-accent mb-2">{s.val}</div>
              <div className="text-sm text-primary-foreground/70 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team Values */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our People</span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3 mb-6">Our Team Values</h2>
        <p className="text-muted-foreground mb-12 text-lg">We are a team of passionate professionals dedicated to delivering excellence in every project.</p>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            { icon: Users, title: "Skilled Craftsmen", desc: "Experienced professionals with meticulous attention to detail and quality." },
            { icon: Shield, title: "Safety First", desc: "Strict adherence to safety protocols and compliance on every site." },
            { icon: Star, title: "Customer Focus", desc: "Your satisfaction is our top priority – we go the extra mile." },
          ].map((v) => (
            <div key={v.title} className="p-6 rounded-2xl hover:bg-secondary/50 transition-colors">
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <v.icon className="h-7 w-7 text-accent" />
              </div>
              <h4 className="font-bold text-lg text-foreground mb-2">{v.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
