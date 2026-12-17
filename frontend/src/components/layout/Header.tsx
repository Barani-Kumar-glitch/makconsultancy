import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Cpu,
  FileCheck2,
  FolderKanban,
  Handshake,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { MakLogo } from "../ui/MakLogo";
import { FALLBACK_DIVISIONS, FALLBACK_PRODUCTS, FALLBACK_SOLUTIONS } from "../../data/fallbackData";

const MENU_BAR_LINKS = [
  {
    to: "/technologies",
    label: "Technologies",
    desc: "Frontend, backend, AI/ML & cloud stack",
    icon: Cpu,
  },
  {
    to: "/portfolio",
    label: "Portfolio",
    desc: "Live software & web platforms delivered",
    icon: FolderKanban,
  },
  {
    to: "/case-studies",
    label: "Case Studies",
    desc: "Client challenges, solutions & outcomes",
    icon: FileCheck2,
  },
  {
    to: "/blog",
    label: "Blog",
    desc: "Engineering insights & playbooks",
    icon: BookOpen,
  },
  {
    to: "/careers",
    label: "Careers",
    desc: "Open engineering & consulting roles",
    icon: Briefcase,
  },
  {
    to: "/partnerships",
    label: "Partnerships",
    desc: "Technology, alliance & academic programs",
    icon: Handshake,
  },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<"services" | "products" | "solutions" | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveMega(null);
    setMobileAccordion(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen && !activeMega) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setActiveMega(null);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setActiveMega(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [menuOpen, activeMega]);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const isMenuBarRouteActive = MENU_BAR_LINKS.some(
    (item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
  );

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center text-xs xl:text-[13px] font-medium whitespace-nowrap transition-colors px-1.5 xl:px-2.5 py-1.5 rounded-md ${
      isActive
        ? "text-[#B8860B] dark:text-[#F5C542] font-semibold bg-[#D4A017]/10"
        : "text-[#111827]/85 dark:text-slate-200 hover:text-[#B8860B] dark:hover:text-[#F5C542]"
    }`;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMega(null)}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-md shadow-sm border-b border-slate-200/70 dark:border-slate-800"
          : "bg-white/85 dark:bg-[#0B0F19]/85 backdrop-blur-sm border-b border-slate-200/40 dark:border-slate-800/40"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 xl:px-8">
        <div className="flex min-h-[68px] py-2.5 sm:py-3 items-center justify-between gap-2 sm:gap-3 xl:gap-4">
          <MakLogo />

          {/* Primary Nav Bar: First 6 up to Industries + Contact Us */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            <div
              onMouseEnter={() => {
                setActiveMega("services");
                setMenuOpen(false);
              }}
              className="relative"
            >
              <NavLink to="/services" className={navLinkClass}>
                <span className="inline-flex items-center gap-0.5">
                  Services <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </NavLink>
            </div>

            <div
              onMouseEnter={() => {
                setActiveMega("products");
                setMenuOpen(false);
              }}
              className="relative"
            >
              <NavLink to="/products" className={navLinkClass}>
                <span className="inline-flex items-center gap-0.5">
                  Products <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </NavLink>
            </div>

            <div
              onMouseEnter={() => {
                setActiveMega("solutions");
                setMenuOpen(false);
              }}
              className="relative"
            >
              <NavLink to="/solutions" className={navLinkClass}>
                <span className="inline-flex items-center gap-0.5">
                  Solutions <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </NavLink>
            </div>

            <NavLink to="/industries" className={navLinkClass}>
              Industries
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact Us
            </NavLink>
          </nav>

          {/* Actions & Menu Bar Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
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
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-gold-metallic px-3 xl:px-4 py-2 xl:py-2.5 text-xs font-bold text-[#111827] shadow-gold transition-transform hover:-translate-y-0.5"
            >
              Book a Consultation
            </Link>

            <button
              type="button"
              onClick={() => {
                setMenuOpen((v) => !v);
                setActiveMega(null);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                menuOpen || isMenuBarRouteActive
                  ? "border-[#D4A017] bg-[#D4A017]/10 text-[#B8860B] dark:text-[#F5C542]"
                  : "border-slate-200 dark:border-slate-700 text-[#111827] dark:text-white hover:border-[#D4A017]"
              }`}
            >
              {menuOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
              <span className="hidden sm:inline lg:hidden xl:inline">Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop / Laptop Mega Menus */}
      {activeMega === "services" && (
        <div className="hidden lg:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-xl">
          <div className="mx-auto max-w-7xl px-6 xl:px-8 py-7 grid grid-cols-3 xl:grid-cols-5 gap-6">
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
        <div className="hidden lg:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-xl">
          <div className="mx-auto max-w-7xl px-6 xl:px-8 py-7 grid grid-cols-3 gap-6">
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
        <div className="hidden lg:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-xl">
          <div className="mx-auto max-w-7xl px-6 xl:px-8 py-7 grid grid-cols-2 xl:grid-cols-4 gap-6">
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

      {/* Laptop / Desktop Menu Bar Panel (Technologies, Portfolio, Case Studies, Blog, Careers, Partnerships) */}
      {menuOpen && (
        <div className="hidden lg:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] shadow-xl">
          <div className="mx-auto max-w-7xl px-6 xl:px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
                Explore More Pages
              </p>
              <Link
                to="/contact"
                className="text-xs font-semibold text-slate-500 hover:text-[#B8860B] dark:hover:text-[#F5C542] inline-flex items-center gap-1"
              >
                Need help? Contact Us <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {MENU_BAR_LINKS.map((item) => {
                const Icon = item.icon;
                const active =
                  location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-start gap-3 rounded-xl border p-4 transition-all group ${
                      active
                        ? "border-[#D4A017] bg-[#D4A017]/10"
                        : "border-slate-200 dark:border-slate-800 hover:border-[#D4A017]"
                    }`}
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-subtle text-[#B8860B] dark:text-[#F5C542]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="font-display font-bold text-sm text-[#111827] dark:text-white group-hover:text-[#B8860B] dark:group-hover:text-[#F5C542] flex items-center gap-1">
                        {item.label}
                        <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                      <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {item.desc}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Tablet Menu Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F19] max-h-[calc(100vh-4.5rem)] overflow-y-auto px-4 sm:px-6 py-5 shadow-xl">
          <div className="mx-auto max-w-3xl space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542] mb-2">
                Navigation
              </p>
              <div className="space-y-1">
                <Link to="/" className="block rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60">
                  Home
                </Link>
                <Link to="/about" className="block rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60">
                  About Us
                </Link>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileAccordion(mobileAccordion === "services" ? null : "services")}
                    className="w-full flex items-center justify-between rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60"
                  >
                    <span>Services (5 Divisions)</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileAccordion === "services" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileAccordion === "services" && (
                    <div className="ml-2 pl-3 space-y-2 py-2 border-l-2 border-[#D4A017]/50">
                      <Link to="/services" className="block text-sm font-semibold text-[#B8860B] dark:text-[#F5C542]">
                        All Services Hub
                      </Link>
                      {FALLBACK_DIVISIONS.map((d) => (
                        <Link key={d.slug} to={`/services/${d.slug}`} className="block text-sm text-slate-600 dark:text-slate-300 py-0.5">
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
                    className="w-full flex items-center justify-between rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60"
                  >
                    <span>Products</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileAccordion === "products" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileAccordion === "products" && (
                    <div className="ml-2 pl-3 space-y-2 py-2 border-l-2 border-[#D4A017]/50">
                      <Link to="/products" className="block text-sm font-semibold text-[#B8860B] dark:text-[#F5C542]">
                        All Products
                      </Link>
                      {FALLBACK_PRODUCTS.map((p) => (
                        <Link key={p.slug} to={`/products/${p.slug}`} className="block text-sm text-slate-600 dark:text-slate-300 py-0.5">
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
                    className="w-full flex items-center justify-between rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60"
                  >
                    <span>Solutions</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileAccordion === "solutions" ? "rotate-180" : ""}`} />
                  </button>
                  {mobileAccordion === "solutions" && (
                    <div className="ml-2 pl-3 space-y-2 py-2 border-l-2 border-[#D4A017]/50">
                      <Link to="/solutions" className="block text-sm font-semibold text-[#B8860B] dark:text-[#F5C542]">
                        All Solutions
                      </Link>
                      {FALLBACK_SOLUTIONS.map((s) => (
                        <Link key={s.slug} to={`/solutions/${s.slug}`} className="block text-sm text-slate-600 dark:text-slate-300 py-0.5">
                          {s.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link to="/industries" className="block rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60">
                  Industries
                </Link>
                <Link to="/contact" className="block rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542] mb-2.5">
                Explore More
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MENU_BAR_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5 text-sm font-medium hover:border-[#D4A017] transition-colors"
                    >
                      <Icon className="h-4 w-4 text-[#D4A017] shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              to="/contact#consultation"
              className="sm:hidden block text-center rounded-xl bg-gold-metallic px-4 py-3 text-sm font-bold text-[#111827] shadow-gold"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
