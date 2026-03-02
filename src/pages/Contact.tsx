import { Phone, Mail, MapPin, ArrowRight, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import heroImg from "@/assets/hero-construction.jpg";

const Contact = () => (
  <Layout>
    <section className="relative py-24 lg:py-32">
      <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />
      <div className="container mx-auto px-4 text-center relative z-10 pt-10">
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Get In Touch</span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mt-3 mb-5">Contact Us</h1>
        <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">Have a project in mind? Get in touch for a free consultation and detailed estimate.</p>
      </div>
    </section>

    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-8 lg:p-10 shadow-sm">
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">Send Us a Message</h2>
            <p className="text-muted-foreground mb-8">Fill in the form below and we'll get back to you within 24 hours.</p>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                  <Input placeholder="Your full name" className="h-12 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <Input type="email" placeholder="your@email.com" className="h-12 rounded-lg" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                  <Input type="tel" placeholder="+91 XXXXX XXXXX" className="h-12 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Project Type</label>
                  <Select>
                    <SelectTrigger className="h-12 rounded-lg"><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">Residential Construction</SelectItem>
                      <SelectItem value="commercial">Commercial Construction</SelectItem>
                      <SelectItem value="interior">Interior Fit-Outs</SelectItem>
                      <SelectItem value="renovation">Renovations & Refurbishments</SelectItem>
                      <SelectItem value="management">Project Management</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                <Textarea placeholder="Tell us about your project, timeline, and requirements..." rows={5} className="rounded-lg" />
              </div>
              <Button className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 rounded-lg text-base font-semibold" size="lg">
                Send Message <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </form>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <h3 className="font-bold text-lg text-foreground mb-6">Contact Information</h3>
              <div className="space-y-6">
                <a href="tel:+919035820966" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Phone</div>
                    <div className="font-semibold text-foreground group-hover:text-accent transition-colors">+91 90358 20966</div>
                  </div>
                </a>
                <a href="mailto:info@abbuilders.in" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Email</div>
                    <div className="font-semibold text-foreground group-hover:text-accent transition-colors">info@abbuilders.in</div>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Address</div>
                    <div className="font-semibold text-foreground">RB Layout, Bengaluru,<br/>Karnataka 560083</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Working Hours</div>
                    <div className="font-semibold text-foreground">Mon – Sat: 9AM – 7PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5!2d77.59!3d12.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU1JzQ4LjAiTiA3N8KwMzUnMjQuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="250" style={{ border: 0 }} allowFullScreen loading="lazy"
                title="AB Builders Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;
