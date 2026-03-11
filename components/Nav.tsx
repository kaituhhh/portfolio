"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#work",    label: "Work"    },
  { href: "#about",   label: "About"   },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] flex items-center justify-between",
        "px-6 md:px-20 py-7 transition-all duration-400",
        scrolled &&
          "bg-[hsl(0_0%_4%_/_0.88)] backdrop-blur-xl border-b border-white/[0.07] !py-[18px]"
      )}
    >
      <a href="#" className="text-[18px] font-bold tracking-[0.12em] text-[var(--primary)]">
        AR
      </a>

      <ul className="flex gap-10 list-none">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={cn(
                "text-[13px] tracking-[0.1em] uppercase text-muted-foreground",
                "relative transition-colors duration-200 hover:text-foreground",
                "after:absolute after:-bottom-[3px] after:left-0 after:h-px",
                "after:w-0 after:bg-[var(--primary)] after:transition-[width] after:duration-300",
                "hover:after:w-full"
              )}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
