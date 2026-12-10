import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
      <Link to="/" className="inline-flex items-center gap-1 hover:text-[#B8860B] transition-colors">
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          {item.to ? (
            <Link to={item.to} className="hover:text-[#B8860B] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-[#111827] dark:text-white">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
