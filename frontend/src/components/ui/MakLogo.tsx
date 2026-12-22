import { Link } from "react-router-dom";
import makLogoImg from "../../assets/mak-logo.png";

interface MakLogoProps {
  compact?: boolean;
  darkText?: boolean;
}

export function MakLogo({ compact = false, darkText = true }: MakLogoProps) {
  return (
    <Link
      to="/"
      aria-label="MAK Consultancy Services Home"
      className="inline-flex shrink-0 items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] rounded-lg"
    >
      <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-2.5 lg:px-2.5 xl:px-3 py-1.5 xl:py-2 shadow-sm ring-1 ring-[#D4A017]/30 transition-transform duration-300 group-hover:scale-105">
        <img
          src={makLogoImg}
          alt="MAK"
          width={857}
          height={106}
          decoding="async"
          className="block h-3.5 sm:h-4 lg:h-3.5 xl:h-5 w-auto max-w-none shrink-0 object-contain select-none"
        />
      </span>
      {!compact && (
        <span className="hidden 2xl:flex flex-col leading-tight whitespace-nowrap">
          <span
            className={`font-display text-sm font-bold tracking-tight ${
              darkText ? "text-[#111827] dark:text-white" : "text-white"
            }`}
          >
            MAK Consultancy
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#B8860B] dark:text-[#F5C542]">
            Services
          </span>
        </span>
      )}
    </Link>
  );
}
