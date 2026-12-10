import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Moon, Sun, X, ArrowRight } from "lucide-react";
import { MakLogo } from "../ui/MakLogo";
import { FALLBACK_DIVISIONS, FALLBACK_PRODUCTS, FALLBACK_SOLUTIONS } from "../../data/fallbackData";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<"services" | "products" | "solutions" | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
  }, [location.pathname]);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13px] font-medium whitespace-nowrap transition-colors px-1.5 py-1.5 rounded-md ${
      isActive
        ? "text-[#B8860B] dark:text-[#F5C542] font-semibold"
        : "text-[#111827]/85 dark:text-slate-200 hover:text-[#B8860B] dark:hover:text-[#F5C542]"
    }`;

  return (
    <header
      onMouseLeave={() => setActiveMega(null)}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-md shadow-sm border-b border-slate-200/70 dark:border-slate-800"
          : "bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 py-3 items-center justify-between gap-4">
          <MakLogo />

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About Us</NavLink>

            <div onMouseEnter={() => setActiveMega("services")} className="relative">
              <NavLink to="/services" className={navLinkClass}>
                <span className="inline-flex items-center gap-0.5">
                  Services <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </NavLink>
            </div>

            <div onMouseEnter={() => setActiveMega("products")} className="relative">
              <NavLink to="/products" className={navLinkClass}>
                <span className="inline-flex items-center gap-0.5">
                  Products <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </NavLink>
            </div>

            <div onMouseEnter={() => setActiveMega("solutions")} className="relative">
              <NavLink to="/solutions" className={navLinkClass}>
                <span className="inline-flex items-center gap-0.5">
                  Solutions <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </NavLink>
            </div>

            <NavLink to="/industries" className={navLinkClass}>Industries</NavLink>
            <NavLink to="/technologies" className={navLinkClass}>Technologies</NavLink>
            <NavLink to="/portfolio" className={navLinkClass}>Portfolio</NavLink>
            <NavLink to="/case-studies" className={navLinkClass}>Case Studies</NavLink>
            <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
            <NavLink to="/careers" className={navLinkClass}>Careers</NavLink>
            <NavLink to="/partnerships" className={navLinkClass}>Partnerships</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleDark}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#D4A017] transition-colors"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/contact#consultation"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gold-metallic px-4 py-2.5 text-xs font-bold text-[#111827] shadow-gold transition-transform hover:-translate-y-0.5"
            >
              Book a Consultation
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[#111827] dark:text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menus */}
      {activeMega === "services" && (
        <div className="hidden xl:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-xl">
          <div className="mx-auto max-w-7xl px-8 py-8 grid grid-cols-5 gap-6">
            {FALLBACK_DIVISIONS.map((div) => (
              <div key={div.slug}>
                <Link
                  to={`/services/${div.slug}`}
                  className="text-sm font-bold text-[#111827] dark:text-white hover:text-[#B8860B] flex items-center gap-1 mb-3"
                >
                  {div.name}
                </Link>
                <ul className="space-y-1.5">
                  {div.services.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        to={`/services/${div.slug}/${svc.slug}`}
                        className="text-xs text-slate-600 dark:text-slate-400 hover:text-[#B8860B] dark:hover:text-[#F5C542] block py-0.5"
                      >
                        {svc.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeMega === "products" && (
        <div className="hidden xl:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-xl">
          <div className="mx-auto max-w-7xl px-8 py-8 grid grid-cols-3 gap-6">
            {FALLBACK_PRODUCTS.map((prod) => (
              <Link
                key={prod.slug}
                to={`/products/${prod.slug}`}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#D4A017] transition-all group"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B8860B] dark:text-[#F5C542]">
                  {prod.division_name}
                </p>
                <h4 className="font-display font-bold text-[#111827] dark:text-white mt-1 group-hover:text-[#B8860B] flex items-center justify-between">
                  {prod.name}
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">{prod.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {activeMega === "solutions" && (
        <div className="hidden xl:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-xl">
          <div className="mx-auto max-w-7xl px-8 py-8 grid grid-cols-4 gap-6">
            {FALLBACK_SOLUTIONS.map((sol) => (
              <Link
                key={sol.slug}
                to={`/solutions/${sol.slug}`}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#D4A017] transition-all"
              >
                <h4 className="font-display font-bold text-sm text-[#111827] dark:text-white">{sol.name}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">{sol.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Hamburger Accordion Menu */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] max-h-[80vh] overflow-y-auto px-4 py-4 space-y-2">
          <Link to="/" className="block py-2 font-medium">Home</Link>
          <Link to="/about" className="block py-2 font-medium">About Us</Link>

          <div>
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === "services" ? null : "services")}
              className="w-full flex items-center justify-between py-2 font-medium"
            >
              <span>Services (5 Divisions)</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileAccordion === "services" ? "rotate-180" : ""}`} />
            </button>
            {mobileAccordion === "services" && (
              <div className="pl-3 space-y-2 pb-2 border-l-2 border-[#D4A017]/50">
                <Link to="/services" className="block text-sm font-semibold text-[#B8860B]">All Services Hub</Link>
                {FALLBACK_DIVISIONS.map((d) => (
                  <Link key={d.slug} to={`/services/${d.slug}`} className="block text-sm text-slate-600 dark:text-slate-300">
                    {d.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === "products" ? null : "products")}
              className="w-full flex items-center justify-between py-2 font-medium"
            >
              <span>Products</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileAccordion === "products" ? "rotate-180" : ""}`} />
            </button>
            {mobileAccordion === "products" && (
              <div className="pl-3 space-y-2 pb-2 border-l-2 border-[#D4A017]/50">
                <Link to="/products" className="block text-sm font-semibold text-[#B8860B]">All Products</Link>
                {FALLBACK_PRODUCTS.map((p) => (
                  <Link key={p.slug} to={`/products/${p.slug}`} className="block text-sm text-slate-600 dark:text-slate-300">
                    {p.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === "solutions" ? null : "solutions")}
              className="w-full flex items-center justify-between py-2 font-medium"
            >
              <span>Solutions</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileAccordion === "solutions" ? "rotate-180" : ""}`} />
            </button>
            {mobileAccordion === "solutions" && (
              <div className="pl-3 space-y-2 pb-2 border-l-2 border-[#D4A017]/50">
                <Link to="/solutions" className="block text-sm font-semibold text-[#B8860B]">All Solutions</Link>
                {FALLBACK_SOLUTIONS.map((s) => (
                  <Link key={s.slug} to={`/solutions/${s.slug}`} className="block text-sm text-slate-600 dark:text-slate-300">
                    {s.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/industries" className="block py-2 font-medium">Industries</Link>
          <Link to="/technologies" className="block py-2 font-medium">Technologies</Link>
          <Link to="/portfolio" className="block py-2 font-medium">Portfolio</Link>
          <Link to="/case-studies" className="block py-2 font-medium">Case Studies</Link>
          <Link to="/blog" className="block py-2 font-medium">Blog</Link>
          <Link to="/careers" className="block py-2 font-medium">Careers</Link>
          <Link to="/partnerships" className="block py-2 font-medium">Partnerships</Link>
          <Link to="/contact" className="block py-2 font-medium">Contact Us</Link>
          <Link
            to="/contact#consultation"
            className="mt-3 block text-center rounded-xl bg-gold-metallic px-4 py-3 text-sm font-bold text-[#111827]"
          >
            Book a Consultation
          </Link>
        </div>
      )}
    </header>
  );
}
