import { GooeyText } from "@/components/ui/gooey-text-morphing";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-15
                 px-6 md:px-20 pt-28 pb-16 lg:pt-0 lg:pb-0"
    >
      {/* Left — copy */}
      <div className="flex flex-col">
        <p className="text-[12px] tracking-[0.18em] uppercase text-muted-foreground mb-7">
          Creative Director &amp; Director of Photography
        </p>

        <h1 className="text-[clamp(48px,6.5vw,96px)] font-bold leading-[1.02] tracking-[-0.03em] mb-6">
          Visual stories
          <br />
          that <em className="not-italic font-normal font-serif text-[var(--primary)]">stay</em>.
        </h1>

        {/* GooeyText morphing roles beneath the headline */}
        <div className="h-[90px] mb-10">
          <GooeyText
            texts={["Director", "Cinematographer", "Storyteller", "Collaborator"]}
            morphTime={1.2}
            cooldownTime={2}
            className="h-full"
            textClassName="!text-[clamp(22px,3vw,36px)] font-light tracking-tight text-muted-foreground"
          />
        </div>

        <a
          href="#work"
          className="inline-flex items-center gap-2.5 self-start px-8 py-3.5
                     border border-white/[0.07] text-[13px] tracking-[0.12em] uppercase
                     text-foreground transition-all duration-250
                     hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-background
                     group"
        >
          View Work
          <ArrowRight
            size={14}
            className="transition-transform duration-250 group-hover:translate-x-1"
          />
        </a>
      </div>

      {/* Right — reel placeholder */}
      <div className="hidden lg:block h-[70vh] max-h-[640px]">
        <div
          className="w-full h-full bg-[#181818] border border-white/[0.07]
                     flex items-end p-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[color-mix(in_srgb,var(--primary)_3%,transparent)] to-transparent" />
          <span className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground">
            Selected Reel — 2024
          </span>
        </div>
      </div>
    </section>
  );
}
