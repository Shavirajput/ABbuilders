import { useState } from "react";
import Layout from "@/components/Layout";
import { X } from "lucide-react";
import heroImg from "@/assets/hero-construction.jpg";

import projectBedroom from "@/assets/project-bedroom.jpg";
import projectHouse1 from "@/assets/project-house-1.jpg";
import projectFoundation from "@/assets/project-foundation.jpg";
import projectApartment from "@/assets/project-apartment.jpg";
import projectCeiling from "@/assets/project-ceiling.jpg";
import projectConstruction1 from "@/assets/project-construction-1.jpg";
import projectMultistory from "@/assets/project-multistory.jpg";
import projectConstruction2 from "@/assets/project-construction-2.jpg";
import projectHouse2 from "@/assets/project-house-2.jpg";
import projectHouse3 from "@/assets/project-house-3.jpg";
import projectCommercial1 from "@/assets/project-commercial-1.jpg";
import projectCommercial2 from "@/assets/project-commercial-2.jpg";
import projectResidentialNew from "@/assets/project-residential-new.jpg";
import projectInteriorHall from "@/assets/project-interior-hall.jpg";
import projectInteriorStaircase from "@/assets/project-interior-staircase.jpg";
import projectConstruction3 from "@/assets/project-construction-3.jpg";
import projectInteriorBathroom from "@/assets/project-interior-bathroom.jpg";
import projectConstruction4 from "@/assets/project-construction-4.jpg";
import projectInteriorRoom from "@/assets/project-interior-room.jpg";

const projects = [
  { id: 1, title: "Luxury Bedroom Interior", category: "interiors", year: "2025", location: "Bengaluru", img: projectBedroom },
  { id: 2, title: "Independent Home, Whitefield", category: "residential", year: "2025", location: "Bengaluru", img: projectHouse1 },
  { id: 3, title: "Foundation & Structural Work", category: "residential", year: "2024", location: "Tamil Nadu", img: projectFoundation },
  { id: 4, title: "Modern Apartment Complex", category: "residential", year: "2025", location: "Bengaluru", img: projectApartment },
  { id: 5, title: "False Ceiling & Interior Finishing", category: "interiors", year: "2024", location: "Bengaluru", img: projectCeiling },
  { id: 6, title: "Multi-Floor Residential Building", category: "residential", year: "2024", location: "Bengaluru", img: projectConstruction1 },
  { id: 7, title: "Multi-Storey Apartment, HSR Layout", category: "residential", year: "2025", location: "Bengaluru", img: projectMultistory },
  { id: 8, title: "Commercial Complex Construction", category: "commercial", year: "2025", location: "Tamil Nadu", img: projectConstruction2 },
  { id: 9, title: "Villa Under Construction, JP Nagar", category: "residential", year: "2024", location: "Bengaluru", img: projectHouse2 },
  { id: 10, title: "Contemporary Home, Indiranagar", category: "residential", year: "2025", location: "Bengaluru", img: projectHouse3 },
  { id: 11, title: "Saanidhyaa Commercial Building", category: "commercial", year: "2025", location: "Bengaluru", img: projectCommercial1 },
  { id: 12, title: "Retail & Office Complex", category: "commercial", year: "2025", location: "Bengaluru", img: projectCommercial2 },
  { id: 13, title: "G+4 Residential Building", category: "residential", year: "2024", location: "Bengaluru", img: projectResidentialNew },
  { id: 14, title: "Premium Villa Interior, Hall", category: "interiors", year: "2025", location: "Bengaluru", img: projectInteriorHall },
  { id: 15, title: "Wooden Staircase & Flooring", category: "interiors", year: "2024", location: "Bengaluru", img: projectInteriorStaircase },
  { id: 16, title: "G+5 Building Under Construction", category: "residential", year: "2024", location: "Bengaluru", img: projectConstruction3 },
  { id: 17, title: "Apartment Bathroom Finishing", category: "interiors", year: "2025", location: "Bengaluru", img: projectInteriorBathroom },
  { id: 18, title: "Residential Construction, Koramangala", category: "residential", year: "2024", location: "Bengaluru", img: projectConstruction4 },
  { id: 19, title: "Designer Living Room Interior", category: "interiors", year: "2025", location: "Bengaluru", img: projectInteriorRoom },
];

const filters = ["all", "residential", "commercial", "interiors"];

const Gallery = () => {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="relative py-24 lg:py-32">
        <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />
        <div className="container mx-auto px-4 text-center relative z-10 pt-10">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Portfolio</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mt-3 mb-5">Our Projects</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">Explore our portfolio of residential, commercial, and interior projects across Bengaluru & Tamil Nadu.</p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-7 py-2.5 rounded-full text-sm font-semibold capitalize transition-all ${
                  active === f
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                    : "bg-secondary text-foreground hover:bg-accent/10 hover:text-accent"
                }`}
              >
                {f === "all" ? `All Projects (${projects.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${projects.filter(p => p.category === f).length})`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelected(p)}
                className="group cursor-pointer bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-foreground group-hover:text-accent transition-colors text-lg">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.location} · {p.year}</p>
                  <span className="inline-block mt-3 px-3 py-1 bg-secondary text-xs font-semibold text-foreground rounded-full capitalize">{p.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-foreground/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-card rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 fade-in duration-200" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={selected.img} alt={selected.title} className="w-full aspect-video object-cover" />
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">{selected.title}</h3>
              <p className="text-muted-foreground mb-3">{selected.location} · {selected.year}</p>
              <span className="inline-block px-4 py-1.5 bg-secondary text-sm font-semibold text-foreground rounded-full capitalize">{selected.category}</span>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
