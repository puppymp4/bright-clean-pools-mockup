import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Sparkles,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  CheckCircle2,
  Star,
  Waves,
  Droplets,
  Hammer,
  Leaf,
  Cpu,
  Quote,
  ArrowUpRight,
  Calendar,
  PenTool,
  Gem,
  Mail,
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// BRAND CONFIG - swap these values when you rebrand for a client.
// Everything in this block is the only thing you should need to
// change to re-skin the site for a new pool service company.
// ═══════════════════════════════════════════════════════════════

const BRAND = {
  name: 'Bright Clean Pools',
  tagline: 'Sparkling Pools, Every Week',
  city: 'Fresno',
  region: 'California',
  since: 2017,
  phone: '(559) 885-5050',
  phoneRaw: '5598855050',
  email: 'trevor@brightcleanpools.com',
  address: '6622 N Woodrow, Fresno, CA 93710',
  license: 'Bonded & Insured',
  hours: 'Mon-Fri: 7am-5pm · Sat: by appointment',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  stats: {
    pools: 150,
    years: 8,
    weekly: 60,
    rating: 5.0,
  },
};

// Web3Forms access key - swap per client when going live.
const WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

// ─── NAVBAR ─────────────────────────────────────────────────────

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Gallery', 'Process', 'Services', 'About', 'FAQ'];

  return (
    <nav
      className={`fixed top-4 left-4 right-4 z-50 rounded-full transition-all duration-500 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-xl py-2.5 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.25)]'
          : 'bg-white/15 backdrop-blur-md py-4 border border-white/25'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#0284c7] flex items-center justify-center">
            <Waves size={18} className="text-[#f8fafc]" />
          </div>
          <span className={`font-display text-xl tracking-tight ${isScrolled ? 'text-[#0f172a]' : 'text-white'}`}>
            {BRAND.name}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                isScrolled ? 'text-[#334155] hover:text-[#0284c7]' : 'text-white/90 hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2.5 bg-[#0284c7] text-[#f8fafc] rounded-full text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#075985] transition-all shadow-lg shadow-[#0284c7]/20"
          >
            Get a Quote
          </a>
        </div>

        <button
          className={`md:hidden ${isScrolled ? 'text-[#0f172a]' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 left-0 right-0 bg-white rounded-3xl p-6 flex flex-col gap-1 md:hidden shadow-xl"
          >
            {[...links, 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="py-3 text-base text-[#0f172a] border-b border-[#0f172a]/5 last:border-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── HERO ───────────────────────────────────────────────────────
// The single most important section on a pool service site.
// Full-bleed imagery, serif display headline, dual CTA, trust chips,
// and a recent-restoration glass card on the right to anchor the eye.

const Hero = () => {
  return (
    <section id="top" className="relative h-[100svh] min-h-[720px] w-full overflow-hidden">
      {/* Full-bleed hero image with slow shimmer */}
      <div className="absolute inset-0 shimmer-slow">
        <img
          src="https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=2400&auto=format&fit=crop"
          alt={`Crystal-clear pool serviced weekly by ${BRAND.name} in ${BRAND.city}`}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 hero-vignette" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-10 items-end pb-28 pt-32">
        {/* Copy column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.2, 0.65, 0.3, 0.9] }}
          className="md:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark mb-7">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} className="text-[#fde68a] fill-[#fde68a]" />
              ))}
            </div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/90 font-medium">
              {BRAND.stats.rating} stars · Serving {BRAND.region} since {BRAND.since}
            </span>
          </div>

          <h1 className="font-display text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight font-light mb-7">
            Bright pools. <br />
            <em className="font-normal text-[#fde68a]">Spotless every week.</em>
          </h1>

          <p className="text-white/85 text-lg md:text-xl max-w-xl leading-relaxed font-light mb-10">
            Trevor and Ryan run a small two-owner pool service crew keeping {BRAND.city} and Clovis pools sparkling year-round. Same hands every visit, balanced chemistry, and the kind of personal care a big route can't match.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group px-7 py-4 bg-[#f8fafc] text-[#0f172a] rounded-full font-semibold text-sm uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-white transition-all shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]"
            >
              Get a Free Quote
              <ChevronRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#gallery"
              className="px-7 py-4 glass-dark text-white rounded-full font-semibold text-sm uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              See Recent Work
            </a>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3 mt-10 text-white/70 text-sm">
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[#fde68a]" />
              {BRAND.license}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={15} className="text-[#fde68a]" />
              {BRAND.stats.weekly} weekly stops
            </span>
            <span className="flex items-center gap-2">
              <Gem size={15} className="text-[#fde68a]" />
              {BRAND.stats.pools}+ pools serviced
            </span>
          </div>
        </motion.div>

        {/* Recent restoration card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="hidden md:block md:col-span-5 md:justify-self-end w-full max-w-sm"
        >
          <div className="glass-dark rounded-3xl overflow-hidden">
            <div className="relative aspect-[5/4]">
              <img
                src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop"
                alt="Recent green-to-clean pool restoration"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] uppercase tracking-[0.18em] text-white font-semibold">
                This Week's Save
              </div>
            </div>
            <div className="p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#fde68a] mb-2">
                Recent Install · North Fresno
              </p>
              <h3 className="font-display text-2xl text-white leading-tight mb-3">
                Fig Garden Ionizer Upgrade
              </h3>
              <p className="text-white/75 text-sm leading-relaxed mb-5">
                Pool Ionizer fitted, chemistry rebalanced, and water clarity dialed up two levels. Lower chemical use, brighter water, and a homeowner finally swimming again.
              </p>
              <a
                href="#gallery"
                className="inline-flex items-center gap-1.5 text-sm text-white font-medium group"
              >
                See the transformation
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/70 to-transparent" />
      </motion.div>
    </section>
  );
};

// ─── TRUST STRIP ────────────────────────────────────────────────

const TrustStrip = () => {
  const items = [
    'Owner-Operated Service',
    'Two-Person Crew',
    'Licensed & Insured',
    'Ionizer Specialists',
    'Same-Day Weekly Visits',
    'Photo Reports Every Visit',
  ];

  return (
    <section className="py-10 bg-[#0f172a] overflow-hidden border-y border-[#fde68a]/10">
      <div className="flex marquee-track gap-16 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-[#fde68a]/70 text-xs uppercase tracking-[0.3em] font-medium flex items-center gap-4"
          >
            <span className="w-1 h-1 rounded-full bg-[#fde68a]/40" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};

// ─── GALLERY ────────────────────────────────────────────────────
// The primary selling tool for a pool service company:
// transformations, weekly routes, and equipment work.

const Gallery = () => {
  const projects = [
    {
      image:
        'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1600&auto=format&fit=crop',
      title: 'Fig Garden Ionizer Install',
      location: 'Fresno, CA',
      tags: ['Ionizer', 'Chemistry Reset', 'Crystal Water'],
      size: 'large',
    },
    {
      image:
        'https://images.unsplash.com/photo-1582610116397-edb318620f90?q=80&w=1600&auto=format&fit=crop',
      title: 'Clovis East Weekly Route',
      location: 'Clovis, CA',
      tags: ['Weekly Service', 'Tile Care'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=1600&auto=format&fit=crop',
      title: 'Riverstone Pump Rebuild',
      location: 'Madera, CA',
      tags: ['Equipment Repair', 'Pump Service'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1615394573835-e2b10cc35b9d?q=80&w=1600&auto=format&fit=crop',
      title: 'North Fresno Filter Swap',
      location: 'Fresno, CA',
      tags: ['Filter Backwash', 'Inspection'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1617850687395-620757feb1f3?q=80&w=1600&auto=format&fit=crop',
      title: 'Woodward Park Green-to-Clean',
      location: 'Fresno, CA',
      tags: ['Algae Reset', 'Chemistry'],
      size: 'medium',
    },
    {
      image:
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1600&auto=format&fit=crop',
      title: 'Clovis Salt Cell Service',
      location: 'Clovis, CA',
      tags: ['Salt Cell', 'Equipment', 'Weekly'],
      size: 'large',
    },
  ];

  return (
    <section id="gallery" className="py-28 md:py-36 px-6 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0284c7] mb-5">
              Recent Care
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] tracking-tight font-light leading-[1.02]">
              Every pool, <em className="font-normal text-[#0284c7]">dialed&nbsp;in.</em>
            </h2>
          </div>
          <p className="text-[#334155] max-w-sm font-light leading-relaxed">
            A look at recent weekly routes, green-to-clean restorations, and equipment overhauls across the Valley. Every visit, photo-documented.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-[1.75rem] ${
                proj.size === 'large' ? 'md:col-span-4 aspect-[16/10]' : 'md:col-span-2 aspect-[4/5]'
              }`}
            >
              <img
                src={proj.image}
                alt={`${proj.title} pool service in ${proj.location}`}
                className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/10 to-transparent opacity-80" />
              <div className="absolute inset-0 p-7 md:p-9 flex flex-col justify-end">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#fde68a] mb-2 font-semibold">
                  {proj.location}
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-white leading-tight mb-3">
                  {proj.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-wider text-white/80 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#0284c7] font-semibold text-sm uppercase tracking-[0.2em] hover:gap-3 transition-all"
          >
            Get on the route
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── PROCESS ────────────────────────────────────────────────────

const Process = () => {
  const steps = [
    {
      num: '01',
      icon: Calendar,
      title: 'Free Quote',
      description:
        "We come out, walk through your pool and equipment, and give you a flat monthly rate. No pressure, no upsells, no surprise fees.",
    },
    {
      num: '02',
      icon: PenTool,
      title: 'Custom Plan',
      description:
        'Service plan built around your pool size, equipment, and how you use it. Salt or chlorine, ionizer or traditional, chemicals included or your own. No contracts, no upsells.',
    },
    {
      num: '03',
      icon: Droplets,
      title: 'Weekly Visits',
      description:
        "It's Trevor or Ryan at your gate, every single week. Brushing, vacuuming, baskets, full chemistry, filter check, equipment inspection. Two owners, one standard.",
    },
    {
      num: '04',
      icon: Sparkles,
      title: 'Peace of Mind',
      description:
        "Photo report after every visit so you know exactly what was done. Pool not crystal? Free re-clean. You enjoy the water, we handle the rest.",
    },
  ];

  return (
    <section id="process" className="py-28 md:py-36 px-6 bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#fde68a] mb-5">
            How It Works
          </p>
          <h2 className="font-display text-5xl md:text-6xl tracking-tight font-light leading-[1.02]">
            From first call to <em className="font-normal text-[#38bdf8]">crystal clear.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-10 md:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative"
            >
              <div className="flex items-center justify-between mb-7">
                <span className="font-display text-[#fde68a]/20 text-7xl font-light">{step.num}</span>
                <div className="w-12 h-12 rounded-full border border-[#fde68a]/30 flex items-center justify-center">
                  <step.icon size={18} className="text-[#fde68a]" />
                </div>
              </div>
              <h3 className="font-display text-2xl mb-3">{step.title}</h3>
              <p className="text-white/65 font-light leading-relaxed text-[15px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICES ───────────────────────────────────────────────────

const Services = () => {
  const services = [
    {
      icon: Droplets,
      title: 'Weekly Pool Service',
      description:
        'Vacuum, brush, baskets, full chemistry, and equipment inspection. Same owner at your gate every week. Chemicals included in your flat monthly rate.',
    },
    {
      icon: Sparkles,
      title: 'Water Chemistry & Balancing',
      description:
        'Full water test every visit. Chlorine, pH, alkalinity, calcium hardness, cyanuric acid, and salt levels dialed in for safe, sparkling water.',
    },
    {
      icon: Cpu,
      title: 'Pool Ionizer Installs',
      description:
        'Our specialty. Ionizer systems cut chemical use, soften the water, and deliver the brightest clarity Fresno homeowners have seen out of their pool.',
    },
    {
      icon: Hammer,
      title: 'Equipment Repair',
      description:
        'Pumps, filters, heaters, salt cells, and automation. We diagnose, repair, and replace pool equipment from the brands you already trust.',
    },
    {
      icon: Leaf,
      title: 'Green-to-Clean Restoration',
      description:
        'Algae blooms cleared in 24 to 72 hours. Shock, brush, filter clean, and full chemistry reset. Back to crystal water, fast.',
    },
    {
      icon: ShieldCheck,
      title: 'Safety & Filter Service',
      description:
        'Filter backwashing, safety equipment inspection, drain covers, and full pump maintenance. Everything checked so your family swims safe.',
    },
  ];

  return (
    <section id="services" className="py-28 md:py-36 px-6 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0284c7] mb-5">
            What We Do
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] tracking-tight font-light leading-[1.02]">
            One crew. Every part of <em className="font-normal text-[#0284c7]">pool care.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group bg-white/60 glass-light p-8 rounded-[1.5rem] hover:bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(2,132,199,0.25)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0284c7]/10 flex items-center justify-center mb-6 group-hover:bg-[#0284c7] transition-colors duration-300">
                <s.icon size={22} className="text-[#0284c7] group-hover:text-[#f8fafc] transition-colors duration-300" />
              </div>
              <h3 className="font-display text-2xl text-[#0f172a] mb-2.5">
                {s.title}
              </h3>
              <p className="text-[#475569] font-light leading-relaxed text-[15px]">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ───────────────────────────────────────────────

const Testimonials = () => {
  const reviews = [
    {
      name: 'Kurtis M.',
      location: 'Fresno, CA',
      text: 'Trevor knows his pools. His team is professional and courteous, and our pool has never looked this good. They actually care, and you can tell on every visit.',
      rating: 5,
    },
    {
      name: 'Michael R.',
      location: 'Clovis, CA',
      text: 'Trevor and Ryan installed an ionizer for us and the difference is night and day. Water is brighter, softer, and uses way less chlorine. Wish we had switched years ago.',
      rating: 5,
    },
    {
      name: 'Anna T.',
      location: 'North Fresno',
      text: 'Pool looks completely different since Bright Clean took over. Crystal water, no algae, and they always send a quick update after the visit. Hands down the best service in Fresno.',
      rating: 5,
    },
  ];

  return (
    <section className="py-28 md:py-36 px-6 bg-[#f1f5f9]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0284c7] mb-5">
            Homeowners
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] tracking-tight font-light leading-[1.02]">
            Word of mouth, <em className="font-normal text-[#0284c7]">earned.</em>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-7 text-[#475569]">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-[#f59e0b] fill-[#f59e0b]" />
              ))}
            </div>
            <span className="text-sm font-medium">
              {BRAND.stats.rating} average · Perfect score on Google
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-[1.5rem] p-8 md:p-9 flex flex-col"
            >
              <Quote size={26} className="text-[#0284c7]/30 mb-5" />
              <blockquote className="font-display text-xl text-[#0f172a] leading-[1.4] font-light mb-8 flex-1">
                "{r.text}"
              </blockquote>
              <figcaption className="flex items-center justify-between pt-6 border-t border-[#0f172a]/8">
                <div>
                  <div className="font-semibold text-[#0f172a] text-sm">{r.name}</div>
                  <div className="text-[#b45309] text-xs mt-0.5">{r.location}</div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(r.rating)].map((_, j) => (
                    <Star key={j} size={12} className="text-[#f59e0b] fill-[#f59e0b]" />
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── ABOUT / CRAFT ──────────────────────────────────────────────

const About = () => {
  return (
    <section id="about" className="py-28 md:py-36 px-6 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] rounded-[2rem] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1400&auto=format&fit=crop"
            alt={`${BRAND.name} pool service crew in ${BRAND.city}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/40 to-transparent" />
        </motion.div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0284c7] mb-5">
            Trevor & Ryan
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-[#0f172a] tracking-tight font-light leading-[1.05] mb-7">
            Two owners. <br />
            Every <em className="font-normal text-[#0284c7]">single visit.</em>
          </h2>
          <p className="text-[#334155] text-lg font-light leading-relaxed mb-5">
            {BRAND.name} is run by Trevor and Ryan, a two-owner pool service team based in {BRAND.city}. No subcontractors, no rotating techs, no hidden fees. When you book us, you get one of us at your gate, every week, every time.
          </p>
          <p className="text-[#334155] text-lg font-light leading-relaxed mb-10">
            We started Bright Clean because the Valley deserved a service that actually shows up. Sparkling water, fair pricing, and the kind of personal touch a 200-pool route just can't deliver.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-[#0f172a]/10">
            <div>
              <div className="font-display text-4xl text-[#0284c7] font-normal mb-1">
                {BRAND.stats.years}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#475569] font-semibold">
                Years in Service
              </div>
            </div>
            <div>
              <div className="font-display text-4xl text-[#0284c7] font-normal mb-1">
                {BRAND.stats.pools}+
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#475569] font-semibold">
                Pools Serviced
              </div>
            </div>
            <div>
              <div className="font-display text-4xl text-[#0284c7] font-normal mb-1">
                {BRAND.stats.weekly}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#475569] font-semibold">
                Weekly Stops
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FAQ ────────────────────────────────────────────────────────

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-[#0f172a]/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-7 flex items-center justify-between text-left gap-6"
        aria-expanded={isOpen}
      >
        <span className="font-display text-xl md:text-2xl text-[#0f172a] leading-snug">
          {question}
        </span>
        <ChevronDown
          size={22}
          className={`text-[#0284c7] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-[#334155] font-light leading-relaxed pb-7 text-[17px] max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: 'What does weekly pool service cost?',
      answer:
        'Most weekly service falls between $140 and $210 per month depending on pool size, equipment, and whether chemicals are included. Trevor or Ryan will walk through your pool in person and give you a flat monthly rate. No surprise charges, ever.',
    },
    {
      question: 'How often do you come out?',
      answer:
        "Once a week, same day, every week. Bi-weekly is available on smaller or off-season pools. Most clients see us every Tuesday or Thursday. We'll lock in a day that works for your schedule.",
    },
    {
      question: 'Do you really install pool ionizers?',
      answer:
        "Yes, ionizers are one of our signature installs. They cut your chemical use, soften the water, and give your pool a brighter, healthier finish. We size and install the right system for your pool, then maintain it on the weekly route.",
    },
    {
      question: 'Do I need to be home for service?',
      answer:
        "Nope. Most of our visits happen while you are at work. We'll send a quick update or photo after every visit so you always know what was done and how the chemistry looks.",
    },
    {
      question: 'What if my pool turns green between visits?',
      answer:
        'Free re-clean. If anything is off when we show up next week, we fix it on us. That is the whole point of a flat monthly rate. You should never be guessing whether your pool is safe to swim in.',
    },
    {
      question: 'Do you do equipment repair and one-time cleans?',
      answer:
        'Yes. Equipment repair, ionizer installs, green-to-clean restorations, and one-time deep cleans for vacation rentals or property managers. Weekly service customers get priority scheduling.',
    },
  ];

  return (
    <section id="faq" className="py-28 md:py-36 px-6 bg-[#f1f5f9]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0284c7] mb-5">
            Common Questions
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] tracking-tight font-light leading-[1.02]">
            What people ask <em className="font-normal text-[#0284c7]">before&nbsp;they&nbsp;sign&nbsp;up.</em>
          </h2>
        </div>
        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICE AREA ───────────────────────────────────────────────

const ServiceArea = () => {
  const areas = [
    'Fresno',
    'North Fresno',
    'Fig Garden',
    'Woodward Park',
    'Clovis',
    'Clovis East',
    'Riverstone',
    'Madera',
    'Old Fig Garden',
    'Bullard',
    'Tower District',
    'Sunnyside',
  ];

  return (
    <section className="py-20 px-6 bg-[#0f172a]">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#fde68a] mb-6">
          Servicing Across {BRAND.region}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {areas.map((area, i) => (
            <span
              key={i}
              className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80 font-light"
            >
              <MapPin size={12} className="inline mr-1.5 text-[#38bdf8]" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CONTACT / QUOTE ────────────────────────────────────────────

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: '',
    poolSize: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Quote Request - ${formData.name}`,
          from_name: formData.name,
          ...formData,
        }),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', project: '', poolSize: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-28 md:py-36 px-6 bg-[#f8fafc] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#0284c7] mb-5">
              Get a Free Quote
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-[#0f172a] tracking-tight font-light leading-[1.02] mb-7">
              Let's keep it <em className="font-normal text-[#0284c7]">crystal.</em>
            </h2>
            <p className="text-[#334155] text-lg font-light leading-relaxed mb-10">
              Tell us a bit about your pool. We'll reach out within one business day to schedule a free walk-through and a flat monthly quote.
            </p>

            <div className="space-y-5">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#0284c7]/10 flex items-center justify-center group-hover:bg-[#0284c7] transition-colors">
                  <Phone size={18} className="text-[#0284c7] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#475569] font-semibold">
                    Call the crew
                  </div>
                  <div className="text-[#0f172a] font-semibold">{BRAND.phone}</div>
                </div>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#0284c7]/10 flex items-center justify-center group-hover:bg-[#0284c7] transition-colors">
                  <Mail size={18} className="text-[#0284c7] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#475569] font-semibold">
                    Email the crew
                  </div>
                  <div className="text-[#0f172a] font-semibold">{BRAND.email}</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0284c7]/10 flex items-center justify-center">
                  <MapPin size={18} className="text-[#0284c7]" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#475569] font-semibold">
                    Office address
                  </div>
                  <div className="text-[#0f172a] font-medium text-sm">{BRAND.address}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.15)]">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16"
                >
                  <CheckCircle2 size={56} className="text-[#0284c7] mx-auto mb-6" />
                  <h4 className="font-display text-3xl text-[#0f172a] mb-3">
                    Quote request received.
                  </h4>
                  <p className="text-[#475569] font-light">
                    We'll be in touch within one business day. If it's urgent, call the crew at {BRAND.phone}.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field
                      label="Full Name"
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(v) => setFormData({ ...formData, name: v })}
                      placeholder="Jordan Alvarez"
                    />
                    <Field
                      label="Phone"
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(v) => setFormData({ ...formData, phone: v })}
                      placeholder="(559) 555-0000"
                    />
                  </div>
                  <Field
                    label="Email"
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(v) => setFormData({ ...formData, email: v })}
                    placeholder="jordan@email.com"
                  />
                  <div className="grid sm:grid-cols-2 gap-5">
                    <SelectField
                      label="Service Type"
                      id="project"
                      value={formData.project}
                      onChange={(v) => setFormData({ ...formData, project: v })}
                      options={[
                        'Weekly pool service',
                        'Green-to-clean restoration',
                        'Equipment repair',
                        'One-time deep clean',
                        'Tile cleaning / acid wash',
                        'Not sure yet',
                      ]}
                    />
                    <SelectField
                      label="Pool Size"
                      id="poolSize"
                      value={formData.poolSize}
                      onChange={(v) => setFormData({ ...formData, poolSize: v })}
                      options={[
                        'Spa only',
                        'Under 15,000 gallons',
                        '15,000 to 25,000 gallons',
                        '25,000+ gallons',
                        'Not sure',
                      ]}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="text-[10px] text-[#475569] uppercase tracking-[0.22em] font-semibold mb-2 block"
                    >
                      Tell us about your pool
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Pool size, current state, equipment brand, and anything else that'd help us quote."
                      className="w-full bg-[#f8fafc] border border-transparent focus:border-[#0284c7] rounded-xl px-5 py-4 text-[#0f172a] placeholder:text-[#475569]/60 focus:outline-none transition-colors resize-none font-light"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-4 bg-[#0284c7] text-[#f8fafc] rounded-xl font-semibold text-sm uppercase tracking-[0.2em] hover:bg-[#075985] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {status === 'sending' ? (
                      'Sending…'
                    ) : (
                      <>
                        Get My Free Quote <ChevronRight size={16} />
                      </>
                    )}
                  </button>
                  {status === 'error' && (
                    <p className="text-red-600 text-sm text-center">
                      Something went wrong. Please call us at {BRAND.phone}.
                    </p>
                  )}
                  <p className="text-[#475569]/70 text-xs text-center font-light">
                    One business day response · No spam, ever
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FIELD HELPERS ──────────────────────────────────────────────

const Field = ({
  label,
  id,
  type,
  required,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  id: string;
  type: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) => (
  <div>
    <label
      htmlFor={id}
      className="text-[10px] text-[#475569] uppercase tracking-[0.22em] font-semibold mb-2 block"
    >
      {label} {required && '*'}
    </label>
    <input
      id={id}
      type={type}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-[#f8fafc] border border-transparent focus:border-[#0284c7] rounded-xl px-5 py-3.5 text-[#0f172a] placeholder:text-[#475569]/60 focus:outline-none transition-colors font-light"
    />
  </div>
);

const SelectField = ({
  label,
  id,
  value,
  onChange,
  options,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) => (
  <div>
    <label
      htmlFor={id}
      className="text-[10px] text-[#475569] uppercase tracking-[0.22em] font-semibold mb-2 block"
    >
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-[#f8fafc] border border-transparent focus:border-[#0284c7] rounded-xl px-5 py-3.5 text-[#0f172a] focus:outline-none transition-colors font-light appearance-none"
    >
      <option value="">Select…</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
);

// ─── FOOTER ─────────────────────────────────────────────────────

const Footer = () => (
  <footer className="bg-[#0f172a] text-white pt-24 pb-10 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-12 gap-14 mb-20">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-[#0284c7] flex items-center justify-center">
              <Waves size={18} className="text-[#f8fafc]" />
            </div>
            <span className="font-display text-2xl">{BRAND.name}</span>
          </div>
          <h4 className="font-display text-3xl md:text-4xl font-light leading-[1.1] mb-8 max-w-md">
            {BRAND.region}'s most reliable <em className="font-normal text-[#38bdf8]">pool service crew.</em>
          </h4>
          <div className="flex gap-3">
            <a
              href={BRAND.social.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#0284c7] hover:border-[#0284c7] transition-all"
            >
              <Instagram size={18} />
            </a>
            <a
              href={BRAND.social.facebook}
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#0284c7] hover:border-[#0284c7] transition-all"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#fde68a] mb-6">
            Crew
          </h5>
          <ul className="space-y-3.5 text-white/70 font-light text-sm">
            <li>
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-white transition-colors">
                {BRAND.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="hover:text-white transition-colors">
                {BRAND.email}
              </a>
            </li>
            <li>{BRAND.address}</li>
            <li>{BRAND.hours}</li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#fde68a] mb-6">
            Explore
          </h5>
          <ul className="space-y-3.5 text-white/70 font-light text-sm">
            <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            <li><a href="#process" className="hover:text-white transition-colors">Process</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Get a Quote</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h5 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#fde68a] mb-6">
            Credentials
          </h5>
          <ul className="space-y-3.5 text-white/70 font-light text-sm">
            <li>{BRAND.license}</li>
            <li>Owner-Operated</li>
            <li>Pool Ionizer Specialists</li>
            <li>Two-Owner Accountability</li>
          </ul>
        </div>
      </div>

      <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-5 text-white/50 text-xs font-light">
        <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <p>Built with care in {BRAND.city}, {BRAND.region}.</p>
      </div>
    </div>
  </footer>
);

// ─── FLOATING CTA ───────────────────────────────────────────────

const FloatingCTA = () => (
  <motion.a
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.2 }}
    href={`tel:${BRAND.phoneRaw}`}
    className="fixed bottom-6 right-6 z-40 w-14 h-14 md:hidden bg-[#0284c7] text-white rounded-full shadow-[0_15px_40px_-10px_rgba(2,132,199,0.6)] flex items-center justify-center hover:bg-[#075985] active:scale-95 transition-all"
    aria-label={`Call ${BRAND.name}`}
  >
    <Phone size={22} />
  </motion.a>
);

// ─── APP ────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Gallery />
        <Process />
        <Services />
        <Testimonials />
        <About />
        <FAQ />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
