"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const socialLinks = [
  { label: "hello@alexreyes.co", href: "mailto:hello@alexreyes.co" },
  { label: "Instagram",          href: "#" },
  { label: "Vimeo",              href: "#" },
  { label: "IMDb",               href: "#" },
];

const projectTypes = [
  { value: "film",       label: "Film / Narrative" },
  { value: "commercial", label: "Commercial"        },
  { value: "editorial",  label: "Editorial"         },
  { value: "other",      label: "Other"             },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1200);
  };

  const inputClass = cn(
    "w-full bg-[#111111] border border-white/[0.07] text-foreground",
    "text-[14px] px-4 py-3.5 outline-none",
    "placeholder:text-muted-foreground",
    "focus:border-[color-mix(in_srgb,var(--primary)_40%,transparent)] transition-colors duration-200",
    "appearance-none"
  );

  return (
    <section id="contact" className="px-6 md:px-20 py-[clamp(80px,12vw,160px)]">
      {/* Header */}
      <div className="flex items-baseline gap-5 mb-15 border-b border-white/[0.07] pb-6">
        <span className="text-[11px] tracking-[0.18em] text-muted-foreground">03</span>
        <h2 className="text-[clamp(28px,4vw,52px)] font-bold tracking-[-0.02em]">Contact</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
        {/* Left */}
        <div>
          <p className="text-[clamp(24px,3vw,40px)] font-bold tracking-[-0.03em] leading-[1.2] mb-12">
            Available for projects<br />starting Q3 2025.
          </p>
          <div className="flex flex-col gap-3">
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-[14px] text-muted-foreground hover:text-[var(--primary)] transition-colors duration-200 inline-flex items-center gap-2"
              >
                <span className="text-white/[0.07] text-[12px]">—</span>
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Form */}
        {sent ? (
          <div className="border border-[color-mix(in_srgb,var(--primary)_30%,transparent)] bg-[color-mix(in_srgb,var(--primary)_4%,transparent)] p-6 text-[14px] text-[var(--primary)] tracking-[0.04em] self-start">
            Message received — I&rsquo;ll be in touch soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                  Name
                </label>
                <input id="name" name="name" type="text" placeholder="Your name" required className={inputClass} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                  Email
                </label>
                <input id="email" name="email" type="email" placeholder="your@email.com" required className={inputClass} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="project" className="text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                Project Type
              </label>
              <select
                id="project"
                name="project"
                defaultValue=""
                className={cn(inputClass, "bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%22 height=%228%22 viewBox=%220 0 12 8%22%3E%3Cpath d=%27M1 1l5 5 5-5%27 stroke=%27%23666%27 stroke-width=%271.5%27 fill=%27none%27 stroke-linecap=%27round%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_16px_center]")}
              >
                <option value="" disabled>Select a category</option>
                {projectTypes.map(({ value, label }) => (
                  <option key={value} value={value} className="bg-[#111111]">{label}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                className={cn(inputClass, "resize-y min-h-[120px]")}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className={cn(
                "inline-flex items-center justify-between gap-4 self-start min-w-[200px]",
                "px-7 py-4 border border-white/[0.07] text-[13px] tracking-[0.12em] uppercase",
                "text-foreground transition-all duration-250",
                "hover:bg-[hsl(var(--primary))] hover:border-[hsl(var(--primary))] hover:text-background",
                "group disabled:opacity-60 disabled:pointer-events-none"
              )}
            >
              <span>{sending ? "Sending…" : "Send Message"}</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
