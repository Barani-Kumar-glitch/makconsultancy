import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 900;
    const stepTime = 16;
    const increment = Math.max(1, Math.ceil(target / (duration / stepTime)));
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 animate-pulse bg-white dark:bg-slate-900">
      <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded mb-4" />
      <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mb-3" />
      <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded mb-2" />
      <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
    </div>
  );
}
