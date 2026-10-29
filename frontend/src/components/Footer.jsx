import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { contact, footer } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

const socialIconMap = {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
};

const Footer = () => {
  const containerRef = useScrollReveal(".reveal-footer");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={containerRef}
      className="relative bg-base-black text-white pt-20 md:pt-28 pb-12 overflow-hidden border-t border-base-border"
    >
      {/* Background radial gradient in user's theme */}
      <div className="theme-glow absolute inset-0 pointer-events-none" />

      {/* Giant watermark text from reference design */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <span className="font-display font-black text-[15vw] leading-none text-white/[0.03] absolute -top-4 left-4 whitespace-nowrap tracking-wider">
          {footer.watermarkTextTop}
        </span>
        <span className="font-display font-black text-[13vw] leading-none text-white/[0.025] absolute bottom-16 right-6 whitespace-nowrap tracking-wide">
          {footer.watermarkTextBottom}
        </span>
      </div>

      <div className="section-container relative z-10">
        {/* Upper Hero Row: Big Headline on Left, Nav + CTA on Right */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 pb-16 md:pb-24">
          {/* Headline */}
          <div className="reveal-footer max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white">
              {footer.headlineStart}
              <br />
              {footer.headlineMiddle}
              <br />
              <span className="bg-red-gradient bg-clip-text text-transparent">
                {footer.headlineAccent}
              </span>
            </h2>
          </div>

          {/* Navigation Links + CTA Button */}
          <div className="reveal-footer flex flex-col items-start lg:items-end gap-8 w-full lg:w-auto">
            {/* Horizontal Nav */}
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400">
              {footer.navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-white transition-colors tracking-wide"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Glowing Pill CTA Button */}
            <a
              href={footer.ctaLink}
              className="inline-flex items-center gap-2.5 bg-red-gradient hover:brightness-110 text-white font-medium text-sm md:text-base px-8 py-3.5 rounded-full shadow-lg shadow-brand-red/30 hover:shadow-brand-red/50 transition-all duration-300 group"
            >
              <span>{footer.ctaButtonText}</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Bottom Bar: Tagline, inline contact info, socials + copyright */}
        <div className="reveal-footer pt-10 border-t border-base-border/70 flex flex-col xl:flex-row items-center justify-between gap-8 text-xs text-gray-400">
          {/* Left: Tagline */}
          <div className="text-center sm:text-left text-gray-400 text-xs tracking-wide">
            {footer.tagline}
          </div>

          {/* Center: Inline Contact Details */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-gray-300 text-xs">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={14} className="text-brand-red shrink-0" />
              <span>{contact.email}</span>
            </a>
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone size={14} className="text-brand-red shrink-0" />
              <span>{contact.phone}</span>
            </a>
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin size={14} className="text-brand-red shrink-0" />
              <span>{contact.location}</span>
            </div>
          </div>

          {/* Right: Social icons, copyright, Back-to-top */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-5">
            {/* Social Icons */}
            <div className="flex items-center gap-2.5">
              {footer.socials.map((s) => {
                const IconComponent = socialIconMap[s.icon] || Github;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <IconComponent size={15} />
                  </a>
                );
              })}
            </div>

            {/* Copyright */}
            <div className="text-[11px] text-gray-400 text-center sm:text-right leading-snug">
              <p>{footer.copyright}</p>
            </div>

            {/* Square Rounded Back to Top Button */}
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-10 h-10 rounded-xl border border-base-border bg-base-panel/70 hover:border-brand-red hover:text-brand-red text-gray-400 flex items-center justify-center transition-colors group cursor-pointer shrink-0"
            >
              <ArrowUp
                size={16}
                className="group-hover:-translate-y-0.5 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
