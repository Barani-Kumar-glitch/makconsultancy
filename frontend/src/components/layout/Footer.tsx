import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { MakLogo } from "../ui/MakLogo";
import { DEFAULT_SITE_SETTINGS, FALLBACK_DIVISIONS } from "../../data/fallbackData";
import { buildWhatsAppHref } from "./FloatingWhatsApp";
import { trackWhatsAppClick } from "../../lib/analytics";

export function Footer() {
  return (
    <footer className="bg-[#111827] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div>
            <MakLogo darkText={false} />
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              End-to-end technology solutions provider delivering enterprise software, AI automation,
              SaaS platforms, cloud DevOps, and digital transformation consulting.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a href="tel:+919176371996" className="flex items-center gap-2 hover:text-[#F5C542]">
                <Phone className="h-4 w-4 text-[#D4A017]" /> +91 9176371996
              </a>
              <a href={`mailto:${DEFAULT_SITE_SETTINGS.email}`} className="flex items-center gap-2 hover:text-[#F5C542]">
                <Mail className="h-4 w-4 text-[#D4A017]" /> {DEFAULT_SITE_SETTINGS.email}
              </a>
              <a
                href={DEFAULT_SITE_SETTINGS.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-slate-400 hover:text-[#F5C542]"
              >
                <MapPin className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                <span>{DEFAULT_SITE_SETTINGS.office_address}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Business Divisions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FALLBACK_DIVISIONS.map((d) => (
                <li key={d.slug}>
                  <Link to={`/services/${d.slug}`} className="hover:text-[#F5C542] transition-colors">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company & Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-[#F5C542]">About Us & Leadership</Link></li>
              <li><Link to="/products" className="hover:text-[#F5C542]">Products</Link></li>
              <li><Link to="/solutions" className="hover:text-[#F5C542]">Solutions</Link></li>
              <li><Link to="/industries" className="hover:text-[#F5C542]">Industries</Link></li>
              <li><Link to="/technologies" className="hover:text-[#F5C542]">Technologies</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#F5C542]">Portfolio</Link></li>
              <li><Link to="/case-studies" className="hover:text-[#F5C542]">Case Studies</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Connect & Grow
            </h3>
            <ul className="space-y-2.5 text-sm mb-6">
              <li><Link to="/blog" className="hover:text-[#F5C542]">Engineering Blog</Link></li>
              <li><Link to="/careers" className="hover:text-[#F5C542]">Careers</Link></li>
              <li><Link to="/partnerships" className="hover:text-[#F5C542]">Partnerships</Link></li>
              <li><Link to="/contact" className="hover:text-[#F5C542]">Contact Us</Link></li>
            </ul>
            <a
              href={buildWhatsAppHref("Hello ArunKumar, I'd like to schedule a technology consultation with MAK Consultancy Services.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("footer")}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4A017]/50 bg-[#D4A017]/10 px-4 py-2.5 text-xs font-semibold text-[#F5C542] hover:bg-[#D4A017]/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} MAK Consultancy Services. Led by ArunKumar Manimaran.</p>
          <p>Software Services Division Launched July 2026 &middot; End-to-End IT Solutions</p>
        </div>
      </div>
    </footer>
  );
}
