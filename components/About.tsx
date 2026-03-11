import { cn } from "@/lib/utils";

const stats = [
  { num: "12+", label: "Years"    },
  { num: "80+", label: "Projects" },
  { num: "3",   label: "Awards"   },
];

const services = [
  {
    title: "Creative Direction",
    desc:  "Concept development, visual identity, campaign strategy, art direction",
  },
  {
    title: "Cinematography",
    desc:  "Film & digital, narrative, documentary, commercial production",
  },
  {
    title: "Editorial",
    desc:  "Fashion, portrait, still life — print and digital publication",
  },
];

export function About() {
  return (
    <section id="about" className="bg-[#111111] px-6 md:px-20 py-[clamp(80px,12vw,160px)]">
      {/* Header */}
      <div className="flex items-baseline gap-5 mb-15 border-b border-white/[0.07] pb-6">
        <span className="text-[11px] tracking-[0.18em] text-muted-foreground">02</span>
        <h2 className="text-[clamp(28px,4vw,52px)] font-bold tracking-[-0.02em]">About</h2>
      </div>

      {/* Bio + portrait */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-20 mb-20">
        <div>
          <p className="text-[clamp(22px,2.8vw,34px)] font-serif italic leading-[1.35] mb-7">
            I create images that don&rsquo;t apologize for being seen.
          </p>
          <p className="text-[15px] leading-[1.8] text-muted-foreground mb-5">
            Based between Los Angeles and New York, I work as a Creative Director
            and Director of Photography across film, commercial, and editorial.
            My practice sits at the intersection of light, tension, and timing —
            chasing the frame that feels inevitable.
          </p>
          <p className="text-[15px] leading-[1.8] text-muted-foreground">
            Clients include Nike, Apple, Vogue, Dazed, A24, and independent
            production companies pushing work that matters. I shoot on 35mm and
            digital. I direct from instinct.
          </p>

          {/* Stats */}
          <div className="flex gap-12 mt-12 pt-10 border-t border-white/[0.07]">
            {stats.map(({ num, label }) => (
              <div key={label}>
                <span className="block text-[42px] font-bold tracking-[-0.04em] leading-none mb-1.5 text-[hsl(var(--primary))]">
                  {num}
                </span>
                <span className="text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Portrait */}
        <div>
          <div className="w-full aspect-[3/4] bg-[#181818] border border-white/[0.07] flex items-center justify-center mb-4">
            <span className="text-[72px] font-bold text-white/[0.07] tracking-[-0.05em]">A</span>
          </div>
          <p className="text-[13px] leading-[1.7] text-muted-foreground">
            Alex Reyes
            <em className="not-italic block text-[12px]">Los Angeles / New York</em>
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/[0.07] pt-15">
        {services.map(({ title, desc }, i) => (
          <div
            key={title}
            className={cn(
              "py-8",
              i !== services.length - 1 && "md:border-r border-white/[0.07] md:pr-12",
              i !== 0 && "md:pl-12 border-t md:border-t-0 border-white/[0.07]"
            )}
          >
            <h4 className="text-[14px] font-semibold tracking-[0.06em] uppercase mb-3">{title}</h4>
            <p className="text-[13px] leading-[1.75] text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

