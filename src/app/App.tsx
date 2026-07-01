import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plane, Hotel, Globe, Ship, Ticket, Headphones,
  FileText, MapPin, ChevronDown, Star, Menu, X,
  Phone, Mail, Instagram, ArrowRight, Search,
  ChevronLeft, ChevronRight, Users, Award, Clock,
  Shield, Check, Calendar, Compass, Anchor
} from "lucide-react";

/* ─── helpers ─────────────────────────────── */

function GoldDivider() {
  return (
    <div className="flex items-center gap-3 justify-center my-4">
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c9a84c]" />
      <div className="w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c9a84c]" />
    </div>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-[#c9a84c] text-[10px] tracking-[0.45em] uppercase mb-3 font-light">{label}</p>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={12}
          className={i < Math.floor(rating) ? "fill-[#c9a84c] text-[#c9a84c]" : "text-[#c9a84c]/25"} />
      ))}
    </div>
  );
}

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

/* ─── data ─────────────────────────────────── */

const NAV_LINKS = [
  "Home", "Flights", "Hotels", "Packages", "Tours",
  "Visa", "Events", "Cruises", "Support", "Contact"
];

const HERO_SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1552152370-fb05b25ff17d?w=1600&h=900&fit=crop&auto=format",
    headline: "Building Your Dreams,",
    sub: "One Destination at a Time.",
  },
  {
    img: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1600&h=900&fit=crop&auto=format",
    headline: "Luxury Stays,",
    sub: "Crafted for Every Journey.",
  },
  {
    img: "https://images.unsplash.com/photo-1554254648-2d58a1bc3fd5?w=1600&h=900&fit=crop&auto=format",
    headline: "Set Sail in Style,",
    sub: "Oceans Await You.",
  },
];

const STATS = [
  { icon: Users,   value: "12,000+", label: "Happy Travelers" },
  { icon: Globe,   value: "85+",     label: "Destinations" },
  { icon: Award,   value: "15+",     label: "Years of Excellence" },
  { icon: Clock,   value: "24/7",    label: "Travel Support" },
];

const DESTINATIONS = [
  { name: "Santorini, Greece", tag: "Island Escape",       dur: "7 Days",  price: "₹1,85,000", rating: 4.9, img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&h=400&fit=crop&auto=format" },
  { name: "Maldives",          tag: "Overwater Paradise",  dur: "6 Days",  price: "₹2,20,000", rating: 5.0, img: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=600&h=400&fit=crop&auto=format" },
  { name: "Tokyo, Japan",      tag: "Cultural Journey",    dur: "8 Days",  price: "₹1,60,000", rating: 4.8, img: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=600&h=400&fit=crop&auto=format" },
  { name: "Swiss Alps",        tag: "Mountain Retreat",    dur: "9 Days",  price: "₹2,50,000", rating: 4.9, img: "https://images.unsplash.com/photo-1552152370-fb05b25ff17d?w=600&h=400&fit=crop&auto=format" },
  { name: "Bali, Indonesia",   tag: "Tropical Haven",      dur: "7 Days",  price: "₹1,40,000", rating: 4.8, img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop&auto=format" },
  { name: "Paris, France",     tag: "Romance & Culture",   dur: "6 Days",  price: "₹1,75,000", rating: 4.9, img: "https://images.unsplash.com/photo-1580502304784-8985b7eb7260?w=600&h=400&fit=crop&auto=format" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma",  loc: "Mumbai",    rating: 5, text: "Next Destination made our Maldives honeymoon absolutely magical. Every detail was perfect — from the overwater bungalow to the sunset cruise. Zain Khan and his team go above and beyond!", trip: "Maldives Honeymoon Package" },
  { name: "Rahul Mehta",   loc: "Bengaluru", rating: 5, text: "The Swiss Alps tour was the trip of a lifetime. The itinerary was thoughtfully planned and the visa process was seamless. I've already booked my next trip with them!", trip: "Swiss Alps Adventure" },
  { name: "Anita Verma",   loc: "Delhi",     rating: 5, text: "Incredible service from start to finish. The Japan cultural tour was organized perfectly — local experiences, great hotels, and their 24/7 support gave us complete peace of mind.", trip: "Japan Cultural Journey" },
];

/* ─── sub-section components ──────────────── */

function ServiceSection({
  id, label, title, italic, body, img, imgAlt, reverse = false, dark = false,
  features, cta
}: {
  id: string; label: string; title: string; italic?: string; body: string;
  img: string; imgAlt: string; reverse?: boolean; dark?: boolean;
  features: string[]; cta: string;
}) {
  return (
    <section id={id} className={`py-24 px-6 ${dark ? "bg-[#0e1c30]" : "bg-background"}`}>
      <div className={`max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center ${reverse ? "md:flex-row-reverse" : ""}`}>
        <motion.div
          initial={{ opacity: 0, x: reverse ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={reverse ? "md:order-2" : ""}
        >
          <SectionLabel label={label} />
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0ead6] leading-tight mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
            {italic && <><br /><span className="italic text-[#c9a84c]">{italic}</span></>}
          </h2>
          <GoldDivider />
          <p className="text-[#8fa3bf] font-light text-sm leading-relaxed mb-8 mt-2">{body}</p>
          <ul className="space-y-3 mb-9">
            {features.map(f => (
              <li key={f} className="flex items-start gap-3">
                <div className="w-5 h-5 border border-[#c9a84c]/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={10} className="text-[#c9a84c]" />
                </div>
                <span className="text-[#8fa3bf] text-sm font-light">{f}</span>
              </li>
            ))}
          </ul>
          <button className="bg-[#c9a84c] text-[#0c1524] text-xs tracking-widest uppercase font-semibold px-8 py-4 hover:bg-[#e0c06a] transition-colors duration-300 flex items-center gap-2">
            {cta} <ArrowRight size={14} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: reverse ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={`relative ${reverse ? "md:order-1" : ""}`}
        >
          <div className="relative h-[420px] overflow-hidden">
            <img src={img} alt={imgAlt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1524]/50 to-transparent" />
          </div>
          <div className={`absolute -bottom-5 ${reverse ? "-right-5" : "-left-5"} w-20 h-20 border-2 border-[#c9a84c]/40 hidden md:block`} />
          <div className={`absolute -top-5 ${reverse ? "-left-5" : "-right-5"} w-10 h-10 bg-[#c9a84c]/20 hidden md:block`} />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── main component ───────────────────────── */

export default function App() {
  const [menuOpen, setMenuOpen]           = useState(false);
  const [heroSlide, setHeroSlide]         = useState(0);
  const [activeTesti, setActiveTesti]     = useState(0);
  const [activeTab, setActiveTab]         = useState("one-way");
  const scrollY = useScrollY();

  const refs: Record<string, React.RefObject<HTMLElement>> = {
    home:     useRef<HTMLElement>(null),
    flights:  useRef<HTMLElement>(null),
    hotels:   useRef<HTMLElement>(null),
    packages: useRef<HTMLElement>(null),
    tours:    useRef<HTMLElement>(null),
    visa:     useRef<HTMLElement>(null),
    events:   useRef<HTMLElement>(null),
    cruises:  useRef<HTMLElement>(null),
    support:  useRef<HTMLElement>(null),
    contact:  useRef<HTMLElement>(null),
  };

  const scrollTo = (key: string) => {
    refs[key.toLowerCase()]?.current?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const t = setInterval(() => setHeroSlide(s => (s + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "'Jost', sans-serif" }}>

      {/* ══ NAVBAR ══ */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 60 ? "bg-[#0c1524]/96 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.6)]" : "bg-transparent"}`}>
        <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center justify-between gap-6">
          <button onClick={() => scrollTo("home")} className="flex flex-col leading-none flex-shrink-0">
            <span className="text-[#c9a84c] font-bold tracking-[0.12em] text-base uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>Next Destination</span>
            <span className="text-[#8fa3bf] text-[8px] tracking-[0.3em] uppercase font-light">── Premium Travel ──</span>
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => scrollTo(l)}
                className="text-[#f0ead6]/70 hover:text-[#c9a84c] text-[10px] tracking-widest uppercase transition-colors duration-300 font-light whitespace-nowrap">
                {l}
              </button>
            ))}
          </nav>

          <button onClick={() => scrollTo("contact")}
            className="hidden lg:block bg-[#c9a84c] text-[#0c1524] text-[10px] tracking-widest uppercase font-semibold px-5 py-2.5 hover:bg-[#e0c06a] transition-colors duration-300 flex-shrink-0">
            Enquire Now
          </button>

          <button className="lg:hidden text-[#c9a84c]" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0c1524]/98 backdrop-blur border-t border-[#c9a84c]/20">
              <div className="px-6 py-6 grid grid-cols-2 gap-4">
                {NAV_LINKS.map(l => (
                  <button key={l} onClick={() => scrollTo(l)}
                    className="text-[#f0ead6]/80 hover:text-[#c9a84c] text-xs tracking-widest uppercase text-left transition-colors py-1">{l}</button>
                ))}
                <button onClick={() => scrollTo("contact")} className="col-span-2 bg-[#c9a84c] text-[#0c1524] text-xs tracking-widest uppercase font-semibold py-3 text-center mt-2">Enquire Now</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ══ HERO ══ */}
      <section ref={refs.home as React.RefObject<HTMLDivElement>} className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={heroSlide} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.3 }} className="absolute inset-0">
            <img src={HERO_SLIDES[heroSlide].img} alt="hero" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0c1524]/65 via-[#0c1524]/40 to-[#0c1524]/85" />
          </motion.div>
        </AnimatePresence>

        {/* corner frames */}
        {["top-28 left-8 border-l-2 border-t-2","top-28 right-8 border-r-2 border-t-2","bottom-24 left-8 border-l-2 border-b-2","bottom-24 right-8 border-r-2 border-b-2"].map(c => (
          <div key={c} className={`absolute w-10 h-10 border-[#c9a84c]/50 hidden md:block ${c}`} />
        ))}

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-[10px] tracking-[0.45em] uppercase font-light">Premium Travel Experience</span>
            <div className="h-px w-10 bg-[#c9a84c]" />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div key={heroSlide} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.7 }}>
              <h1 className="text-5xl md:text-7xl font-bold text-[#f0ead6] leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                {HERO_SLIDES[heroSlide].headline}
              </h1>
              <h1 className="text-5xl md:text-7xl font-bold italic text-[#c9a84c] leading-tight mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
                {HERO_SLIDES[heroSlide].sub}
              </h1>
            </motion.div>
          </AnimatePresence>

          {/* Quick search tabs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="bg-[#0c1524]/80 backdrop-blur border border-[#c9a84c]/25 max-w-3xl mx-auto">
            <div className="flex border-b border-[#c9a84c]/20">
              {["one-way","round-trip","multi-city"].map(t => (
                <button key={t} onClick={() => setActiveTab(t)}
                  className={`px-5 py-3 text-[10px] tracking-widest uppercase transition-colors duration-300 ${activeTab === t ? "bg-[#c9a84c] text-[#0c1524] font-semibold" : "text-[#8fa3bf] hover:text-[#c9a84c]"}`}>
                  {t.replace("-", " ")}
                </button>
              ))}
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input placeholder="From — City or Airport" className="bg-[#1a2e4a] border border-[#c9a84c]/20 px-4 py-3 text-xs text-[#f0ead6] placeholder:text-[#8fa3bf]/60 focus:outline-none focus:border-[#c9a84c] transition-colors" />
              <input placeholder="To — City or Airport" className="bg-[#1a2e4a] border border-[#c9a84c]/20 px-4 py-3 text-xs text-[#f0ead6] placeholder:text-[#8fa3bf]/60 focus:outline-none focus:border-[#c9a84c] transition-colors" />
              <button className="bg-[#c9a84c] text-[#0c1524] text-[10px] tracking-widest uppercase font-semibold px-4 py-3 hover:bg-[#e0c06a] transition-colors flex items-center justify-center gap-2">
                <Search size={13} /> Search Flights
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex flex-wrap justify-center gap-4 mt-7">
            <button onClick={() => scrollTo("packages")} className="border border-[#c9a84c] text-[#c9a84c] text-[10px] tracking-widest uppercase px-8 py-3.5 hover:bg-[#c9a84c] hover:text-[#0c1524] transition-all duration-300">View Packages</button>
            <button onClick={() => scrollTo("contact")} className="bg-[#c9a84c] text-[#0c1524] text-[10px] tracking-widest uppercase font-semibold px-8 py-3.5 hover:bg-[#e0c06a] transition-colors">Plan My Trip</button>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setHeroSlide(i)}
              className={`transition-all duration-300 ${i === heroSlide ? "w-8 h-1 bg-[#c9a84c]" : "w-2.5 h-1 bg-[#c9a84c]/30"}`} />
          ))}
        </div>

        <motion.div className="absolute bottom-8 right-8 hidden md:flex items-center gap-2 text-[#c9a84c]/50 text-[10px] tracking-widest uppercase"
          animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={14} /> Scroll
        </motion.div>
      </section>

      {/* ══ STATS ══ */}
      <section className="bg-[#122035] border-y border-[#c9a84c]/20">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x divide-[#c9a84c]/20">
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-2 py-2">
              <Icon size={20} className="text-[#c9a84c]" />
              <span className="text-2xl font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>{value}</span>
              <span className="text-[#8fa3bf] text-[10px] tracking-widest uppercase">{label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ 1. FLIGHT BOOKING ══ */}
      <section ref={refs.flights as React.RefObject<HTMLDivElement>} id="flights">
        <ServiceSection
          id="flights-inner" label="Take Off" title="Flight" italic="Booking"
          body="From last-minute domestic hops to long-haul international adventures, we find you the best fares across all major airlines. Our flight specialists handle everything — seat selection, meal preferences, and connecting flights — so your journey starts perfectly."
          img="https://images.unsplash.com/photo-1524592714635-d77511a4834d?w=700&h=500&fit=crop&auto=format"
          imgAlt="Airplane on runway"
          features={[
            "Domestic & International flights at best fares",
            "Business Class & Economy options",
            "Multi-city and stopover itineraries",
            "24-hr ticket confirmation & e-ticket delivery",
            "Seat selection & special meal requests",
            "Airline miles & reward program assistance",
          ]}
          cta="Book a Flight"
          dark={false}
        />
      </section>

      {/* ══ 2. HOTEL BOOKING ══ */}
      <section ref={refs.hotels as React.RefObject<HTMLDivElement>} id="hotels">
        <ServiceSection
          id="hotels-inner" label="Rest in Luxury" title="Hotel" italic="Booking"
          body="From boutique hillside retreats to five-star beachfront resorts, we match you with accommodations that elevate every stay. We've personally vetted our hotel partners to ensure exceptional comfort, service, and value."
          img="https://images.unsplash.com/photo-1742844552700-3926862c5311?w=700&h=500&fit=crop&auto=format"
          imgAlt="Luxury hotel with outdoor view"
          features={[
            "500+ curated hotels across 85+ destinations",
            "Boutique, resort, heritage & business hotels",
            "Best-rate guarantee with no booking fees",
            "Room category selection & special requests",
            "Early check-in / late check-out assistance",
            "Honeymoon & anniversary room setups",
          ]}
          cta="Find Hotels"
          reverse dark
        />
      </section>

      {/* ══ DESTINATIONS GRID ══ */}
      <section ref={refs.packages as React.RefObject<HTMLDivElement>} className="py-24 px-6 max-w-7xl mx-auto" id="packages">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel label="Curated For You" />
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>Holiday Packages</h2>
          <GoldDivider />
          <p className="text-[#8fa3bf] max-w-xl mx-auto text-sm leading-relaxed font-light mt-3">Handpicked all-inclusive journeys — flights, hotels, sightseeing, and transfers bundled into one seamless experience.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((d, i) => (
            <motion.div key={d.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}
              whileHover={{ y: -6 }} className="group relative bg-[#122035] border border-[#c9a84c]/15 overflow-hidden cursor-pointer hover:border-[#c9a84c]/40 transition-colors duration-400">
              <div className="relative h-52 overflow-hidden">
                <img src={d.img} alt={d.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1524]/80 to-transparent" />
                <span className="absolute top-4 left-4 bg-[#c9a84c] text-[#0c1524] text-[9px] tracking-widest uppercase font-semibold px-2.5 py-1">{d.tag}</span>
                <span className="absolute top-4 right-4 bg-[#0c1524]/80 text-[#f0ead6] text-[9px] tracking-wider px-2.5 py-1 border border-[#c9a84c]/25">{d.dur}</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-1.5">
                  <h3 className="text-base font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>{d.name}</h3>
                  <StarRating rating={d.rating} />
                </div>
                <p className="text-[#8fa3bf] text-[10px] mb-3 flex items-center gap-1"><MapPin size={10} />Starting from</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#c9a84c] text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{d.price}</span>
                  <button className="flex items-center gap-1.5 text-[#c9a84c] text-[10px] tracking-wider uppercase group-hover:gap-3 transition-all duration-300">View <ArrowRight size={12} /></button>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#c9a84c]/0 via-[#c9a84c] to-[#c9a84c]/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Package highlights */}
        <div className="mt-16 bg-[#0e1c30] border border-[#c9a84c]/20 p-10">
          <div className="text-center mb-10">
            <SectionLabel label="What's Included" />
            <h3 className="text-2xl font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>Every Package Includes</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Plane,    title: "Return Flights",      desc: "Economy or business class" },
              { icon: Hotel,    title: "Hotel Stays",         desc: "4★ & 5★ properties" },
              { icon: Compass,  title: "Sightseeing Tours",   desc: "Local expert guides" },
              { icon: Calendar, title: "Full Itinerary",      desc: "Day-by-day plan" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-5 border border-[#c9a84c]/15 hover:border-[#c9a84c]/40 transition-colors">
                <Icon size={22} className="text-[#c9a84c] mx-auto mb-3" />
                <p className="text-[#f0ead6] text-xs font-semibold tracking-wider uppercase mb-1">{title}</p>
                <p className="text-[#8fa3bf] text-[11px] font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. TOUR PLANNING ══ */}
      <section ref={refs.tours as React.RefObject<HTMLDivElement>} id="tours">
        <ServiceSection
          id="tours-inner" label="Your Journey, Your Way" title="Tour" italic="Planning"
          body="Our destination experts craft bespoke day-by-day itineraries tailored to your interests, pace, and budget. Whether you want cultural immersion, adventure, wellness, or pure relaxation — we design it around you."
          img="https://images.unsplash.com/photo-1504598318550-17eba1008a68?w=700&h=500&fit=crop&auto=format"
          imgAlt="Travel map planning"
          features={[
            "Personalized itineraries based on your preferences",
            "Solo, couple, family & group tour planning",
            "Local guides with cultural expertise",
            "Flexible pace — leisure, moderate, or active",
            "Hidden gems & off-the-beaten-path experiences",
            "Real-time itinerary adjustments during travel",
          ]}
          cta="Plan My Tour"
          dark={false}
        />
      </section>

      {/* ══ 4. VISA ASSISTANCE ══ */}
      <section ref={refs.visa as React.RefObject<HTMLDivElement>} id="visa">
        <ServiceSection
          id="visa-inner" label="Hassle-Free Paperwork" title="Visa" italic="Assistance"
          body="Navigating visa requirements is stressful — we make it simple. Our visa specialists prepare and review your entire application, keeping you informed at every step with guaranteed accuracy and fast turnaround."
          img="https://images.unsplash.com/photo-1553697388-94e804e2f0f6?w=700&h=500&fit=crop&auto=format"
          imgAlt="Person holding passports"
          features={[
            "Tourist, business & transit visa processing",
            "Document checklist & preparation support",
            "Application review by certified specialists",
            "Visa-on-arrival & e-Visa guidance",
            "Embassy appointment scheduling",
            "Urgent / emergency visa processing available",
          ]}
          cta="Apply for Visa"
          reverse dark
        />
      </section>

      {/* ══ 5. EVENT & TICKET BOOKING ══ */}
      <section ref={refs.events as React.RefObject<HTMLDivElement>} id="events" className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <SectionLabel label="Live Experiences" />
            <h2 className="text-4xl md:text-5xl font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>Event & Ticket <span className="italic text-[#c9a84c]">Booking</span></h2>
            <GoldDivider />
            <p className="text-[#8fa3bf] max-w-xl mx-auto text-sm leading-relaxed font-light mt-3">From sold-out concerts to Formula 1 races — we get you access to the world's most coveted live experiences.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div className="relative h-[400px] overflow-hidden" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700&h=500&fit=crop&auto=format" alt="Concert" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1524]/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-[#0c1524]/80 backdrop-blur border border-[#c9a84c]/30 p-4">
                  <p className="text-[#c9a84c] text-[10px] tracking-widest uppercase mb-1">Featured Event</p>
                  <p className="text-[#f0ead6] font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>New Year's Eve Gala — Dubai 2026</p>
                  <p className="text-[#8fa3bf] text-xs mt-1">Tickets from ₹35,000 per person</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: "🎵", label: "Concerts & Music Festivals" },
                  { icon: "🏎️", label: "Formula 1 & Sports Events" },
                  { icon: "🎭", label: "Theatre & Broadway Shows" },
                  { icon: "⚽", label: "Football & Cricket Matches" },
                  { icon: "🎨", label: "Art Exhibitions & Expos" },
                  { icon: "🎆", label: "New Year & Carnival Events" },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-3 bg-[#122035] border border-[#c9a84c]/15 p-4 hover:border-[#c9a84c]/40 transition-colors">
                    <span className="text-xl">{icon}</span>
                    <span className="text-[#8fa3bf] text-xs font-light">{label}</span>
                  </div>
                ))}
              </div>
              <ul className="space-y-2.5 mb-8">
                {["Exclusive access to sold-out events", "VIP & hospitality packages available", "Official tickets with digital delivery", "Group bookings & corporate events"].map(f => (
                  <li key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 border border-[#c9a84c]/50 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-[#c9a84c]" />
                    </div>
                    <span className="text-[#8fa3bf] text-sm font-light">{f}</span>
                  </li>
                ))}
              </ul>
              <button className="bg-[#c9a84c] text-[#0c1524] text-[10px] tracking-widest uppercase font-semibold px-8 py-4 hover:bg-[#e0c06a] transition-colors flex items-center gap-2">
                Browse Events <Ticket size={13} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ 6. CRUISE BOOKING ══ */}
      <section ref={refs.cruises as React.RefObject<HTMLDivElement>} id="cruises">
        <ServiceSection
          id="cruises-inner" label="Set Sail" title="Cruise" italic="Booking"
          body="Drift across the Mediterranean, the Caribbean, or the Norwegian fjords aboard world-class cruise liners. We handle cabin selection, dining preferences, shore excursions, and embarkation logistics — you just show up and enjoy."
          img="https://images.unsplash.com/photo-1554254648-2d58a1bc3fd5?w=700&h=500&fit=crop&auto=format"
          imgAlt="White cruise ship at sunset"
          features={[
            "Mediterranean, Caribbean, Alaska & Asia itineraries",
            "Inside, ocean-view, balcony & suite cabins",
            "Shore excursion booking at every port",
            "Dining package & specialty restaurant reservations",
            "Family, romantic & solo cruiser options",
            "All-inclusive and luxury cruise lines",
          ]}
          cta="Explore Cruises"
          reverse dark
        />
      </section>

      {/* ══ 7. 24/7 TRAVEL SUPPORT ══ */}
      <section ref={refs.support as React.RefObject<HTMLDivElement>} id="support" className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <SectionLabel label="Always By Your Side" />
            <h2 className="text-4xl md:text-5xl font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>24/7 Travel <span className="italic text-[#c9a84c]">Support</span></h2>
            <GoldDivider />
            <p className="text-[#8fa3bf] max-w-xl mx-auto text-sm leading-relaxed font-light mt-3">
              We're always here — day or night, at home or abroad. Our dedicated support team resolves any issue within minutes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { icon: Phone,     title: "Phone Support",       desc: "Reach a human expert instantly, any time of day or night. No bots, no menus.", badge: "< 2 min response" },
              { icon: Mail,      title: "Email & WhatsApp",    desc: "Drop us a message on WhatsApp or email. We respond within 15 minutes.", badge: "15 min response" },
              { icon: Headphones,title: "Dedicated Travel Desk",desc: "Each booking gets a named travel manager — one point of contact throughout your trip.", badge: "Personal manager" },
            ].map(({ icon: Icon, title, desc, badge }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="bg-[#122035] border border-[#c9a84c]/20 p-8 text-center hover:border-[#c9a84c]/50 transition-colors group">
                <div className="w-14 h-14 border border-[#c9a84c]/40 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#c9a84c]/10 transition-colors">
                  <Icon size={22} className="text-[#c9a84c]" />
                </div>
                <span className="inline-block bg-[#c9a84c]/15 text-[#c9a84c] text-[9px] tracking-widest uppercase px-2.5 py-1 mb-3">{badge}</span>
                <h3 className="text-[#f0ead6] font-semibold text-sm tracking-wider uppercase mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="text-[#8fa3bf] text-xs font-light leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center bg-[#0e1c30] border border-[#c9a84c]/20 p-10">
            <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <SectionLabel label="We've Got You Covered" />
              <h3 className="text-2xl font-bold text-[#f0ead6] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>What We Handle For You</h3>
              {[
                "Flight delays & emergency rebooking",
                "Lost passport or document assistance",
                "Hotel issues & last-minute upgrades",
                "Medical emergencies & local hospital referrals",
                "Weather disruptions & itinerary rescheduling",
                "Currency & insurance claim support",
              ].map(item => (
                <div key={item} className="flex items-center gap-3 mb-3">
                  <Shield size={13} className="text-[#c9a84c] flex-shrink-0" />
                  <span className="text-[#8fa3bf] text-sm font-light">{item}</span>
                </div>
              ))}
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-72 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1626863905121-3b0c0ed7b94c?w=600&h=400&fit=crop&auto=format" alt="Customer support" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0e1c30]/60 to-transparent" />
              <div className="absolute bottom-6 left-6 bg-[#c9a84c] px-5 py-4">
                <p className="text-[#0c1524] font-bold text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>24/7</p>
                <p className="text-[#0c1524] text-[10px] tracking-widest uppercase font-semibold">Always Available</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="py-24 px-6 bg-[#0e1c30]">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <SectionLabel label="Traveler Stories" />
            <h2 className="text-4xl md:text-5xl font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>What Our Guests Say</h2>
            <GoldDivider />
          </motion.div>
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div key={activeTesti} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}
                className="bg-[#122035] border border-[#c9a84c]/20 p-10 text-center">
                <div className="flex justify-center mb-5"><StarRating rating={TESTIMONIALS[activeTesti].rating} /></div>
                <p className="text-[#f0ead6] text-lg leading-relaxed mb-8 italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                  "{TESTIMONIALS[activeTesti].text}"
                </p>
                <div className="h-px w-14 bg-[#c9a84c]/40 mx-auto mb-5" />
                <p className="text-[#c9a84c] font-semibold tracking-wider uppercase text-sm">{TESTIMONIALS[activeTesti].name}</p>
                <p className="text-[#8fa3bf] text-xs mt-1">{TESTIMONIALS[activeTesti].loc} · {TESTIMONIALS[activeTesti].trip}</p>
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={() => setActiveTesti(a => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="w-10 h-10 border border-[#c9a84c]/40 flex items-center justify-center text-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors">
                <ChevronLeft size={16} />
              </button>
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setActiveTesti(i)}
                  className={`transition-all duration-300 ${i === activeTesti ? "w-6 h-1 bg-[#c9a84c]" : "w-2.5 h-1 bg-[#c9a84c]/30"}`} />
              ))}
              <button onClick={() => setActiveTesti(a => (a + 1) % TESTIMONIALS.length)}
                className="w-10 h-10 border border-[#c9a84c]/40 flex items-center justify-center text-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section ref={refs.contact as React.RefObject<HTMLDivElement>} id="contact" className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel label="Get In Touch" />
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0ead6]" style={{ fontFamily: "'Playfair Display', serif" }}>Plan Your Journey</h2>
          <GoldDivider />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Business card */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="bg-gradient-to-br from-[#122035] to-[#0e1c30] border border-[#c9a84c]/30 overflow-hidden">
            <div className="bg-[#0c1524] p-8 border-b border-[#c9a84c]/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-px bg-[#c9a84c]" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
                <div className="w-8 h-px bg-[#c9a84c]" />
              </div>
              <h3 className="text-[#c9a84c] text-3xl font-bold tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>Next Destination</h3>
              <p className="text-[#8fa3bf] text-[10px] tracking-[0.35em] uppercase font-light mt-1">── Premium Travel ──</p>
              <div className="mt-5">
                <p className="text-[#8fa3bf] text-[10px] tracking-widest uppercase font-light">Proprietor</p>
                <p className="text-[#f0ead6] text-xl font-bold tracking-wide mt-0.5" style={{ fontFamily: "'Playfair Display', serif" }}>Zain Khan</p>
              </div>
            </div>
            <div className="p-8 space-y-4">
              {[
                { icon: Phone,     text: "7670815145",                      href: "tel:7670815145" },
                { icon: Mail,      text: "nextdestinationhub@gmail.com",    href: "mailto:nextdestinationhub@gmail.com" },
                { icon: Instagram, text: "nextdestinationhub",              href: "#" },
                { icon: MapPin,    text: "Building Your Dreams, One Destination at a Time.", href: null },
              ].map(({ icon: Icon, text, href }) => (
                <div key={text} className="flex items-start gap-4 group">
                  <div className="w-9 h-9 border border-[#c9a84c]/30 flex items-center justify-center flex-shrink-0 group-hover:border-[#c9a84c] transition-colors">
                    <Icon size={14} className="text-[#c9a84c]" />
                  </div>
                  {href
                    ? <a href={href} className="text-[#8fa3bf] text-sm hover:text-[#c9a84c] transition-colors pt-1.5 font-light">{text}</a>
                    : <p className="text-[#8fa3bf] text-sm pt-1.5 font-light italic">{text}</p>
                  }
                </div>
              ))}
            </div>
            <div className="px-8 pb-6">
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-[#c9a84c]/20" />
                <span className="text-[#c9a84c] text-[9px] tracking-[0.35em] uppercase">We Plan, You Experience</span>
                <div className="h-px flex-1 bg-[#c9a84c]/20" />
              </div>
            </div>
          </motion.div>

          {/* Enquiry form */}
          <motion.form initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="space-y-5" onSubmit={e => e.preventDefault()}>
            {[
              { label: "Full Name",               placeholder: "Your full name",             type: "text" },
              { label: "Email Address",            placeholder: "your@email.com",             type: "email" },
              { label: "Phone Number",             placeholder: "+91 00000 00000",            type: "tel" },
              { label: "Service Required",         placeholder: "e.g. Holiday Package, Visa, Cruise…", type: "text" },
              { label: "Destination of Interest",  placeholder: "e.g. Maldives, Europe, Japan…",       type: "text" },
            ].map(({ label, placeholder, type }) => (
              <div key={label}>
                <label className="block text-[#8fa3bf] text-[10px] tracking-widest uppercase mb-2 font-light">{label}</label>
                <input type={type} placeholder={placeholder}
                  className="w-full bg-[#122035] border border-[#c9a84c]/20 focus:border-[#c9a84c] outline-none px-4 py-3.5 text-sm text-[#f0ead6] placeholder:text-[#8fa3bf]/50 transition-colors font-light" />
              </div>
            ))}
            <div>
              <label className="block text-[#8fa3bf] text-[10px] tracking-widest uppercase mb-2 font-light">Message</label>
              <textarea rows={4} placeholder="Tell us about your dream trip…"
                className="w-full bg-[#122035] border border-[#c9a84c]/20 focus:border-[#c9a84c] outline-none px-4 py-3.5 text-sm text-[#f0ead6] placeholder:text-[#8fa3bf]/50 transition-colors font-light resize-none" />
            </div>
            <button type="submit"
              className="w-full bg-[#c9a84c] text-[#0c1524] font-semibold text-xs tracking-widest uppercase py-4 hover:bg-[#e0c06a] transition-colors flex items-center justify-center gap-2">
              Send Enquiry <ArrowRight size={15} />
            </button>
          </motion.form>
        </div>
      </section>

      {/* ══ NEWSLETTER ══ */}
      <section className="py-16 px-6 bg-[#c9a84c]">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-[#0c1524] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Stay Inspired</h3>
          <p className="text-[#0c1524]/70 text-sm mb-7 font-light">Exclusive deals, destination guides & luxury offers — straight to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
            <input type="email" placeholder="Your email address"
              className="flex-1 bg-[#0c1524]/15 border border-[#0c1524]/20 px-5 py-4 text-sm text-[#0c1524] placeholder:text-[#0c1524]/50 focus:outline-none focus:bg-[#0c1524]/25 transition-colors font-light" />
            <button className="bg-[#0c1524] text-[#c9a84c] text-[10px] tracking-widest uppercase font-semibold px-7 py-4 hover:bg-[#1a2e4a] transition-colors">Subscribe</button>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="bg-[#080f1a] border-t border-[#c9a84c]/20 pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <h4 className="text-[#c9a84c] text-base font-bold tracking-wide uppercase mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Next Destination</h4>
              <p className="text-[#8fa3bf] text-[9px] tracking-[0.35em] uppercase mb-4 font-light">Premium Travel</p>
              <p className="text-[#8fa3bf] text-xs font-light leading-relaxed">Building Your Dreams, One Destination at a Time. Premium travel experiences crafted with care and expertise by Zain Khan.</p>
            </div>
            {[
              { title: "Quick Links",  links: ["Home","Flight Booking","Hotel Booking","Holiday Packages","Tour Planning","Contact"] },
              { title: "Services",     links: ["Visa Assistance","Event & Ticket Booking","Cruise Booking","24/7 Travel Support","Group Tours","Corporate Travel"] },
              { title: "Contact",      links: ["7670815145","nextdestinationhub@gmail.com","@nextdestinationhub"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h5 className="text-[#f0ead6] text-[10px] tracking-widest uppercase font-semibold mb-5">{title}</h5>
                <ul className="space-y-2.5">
                  {links.map(l => <li key={l}><a href="#" className="text-[#8fa3bf] text-xs hover:text-[#c9a84c] transition-colors font-light">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#c9a84c]/15 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#8fa3bf] text-xs font-light">© 2025 Next Destination Premium Travel. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-[#c9a84c]/40" />
              <span className="text-[#c9a84c] text-[9px] tracking-[0.4em] uppercase font-light">We Plan, You Experience</span>
              <div className="h-px w-8 bg-[#c9a84c]/40" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
