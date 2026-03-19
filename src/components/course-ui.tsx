import Link from "next/link";
import type { ReactNode } from "react";

type Accent = "cyan" | "blue" | "fuchsia" | "amber";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type PanelProps = {
  accent?: Accent;
  className?: string;
  children: ReactNode;
};

type CodePanelProps = {
  accent?: Accent;
  title: string;
  code: string;
  footer?: string;
};

type LabLinkProps = {
  href: string;
  title: string;
  route: string;
  description: string;
};

type PageFrameProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const accentStyles: Record<Accent, string> = {
  cyan: "border-cyan-400/30 bg-cyan-500/6",
  blue: "border-blue-400/30 bg-blue-500/6",
  fuchsia: "border-fuchsia-400/30 bg-fuchsia-500/6",
  amber: "border-amber-400/30 bg-amber-500/6",
};

const accentPillSurface: Record<Accent, string> = {
  cyan: "bg-cyan-400/12 ring-cyan-300/25",
  blue: "bg-blue-400/12 ring-blue-300/25",
  fuchsia: "bg-fuchsia-400/12 ring-fuchsia-300/25",
  amber: "bg-amber-400/12 ring-amber-300/25",
};

const accentPillInk: Record<Accent, string> = {
  cyan: "text-cyan-100",
  blue: "text-blue-100",
  fuchsia: "text-fuchsia-100",
  amber: "text-amber-100",
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="font-mono text-sm uppercase tracking-[0.32em] text-brand-blue">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl leading-tight tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="text-lg leading-8 text-slate-700">{description}</p>
    </div>
  );
}

export function Panel({ accent = "cyan", className, children }: PanelProps) {
  return (
    <div
      className={cn(
        "rounded-[2rem] border bg-slate-950/92 p-6 text-slate-100 shadow-[0_18px_60px_-28px_rgba(15,23,42,0.85)] backdrop-blur",
        accentStyles[accent],
        className,
      )}
    >
      {children}
    </div>
  );
}

export function AccentTag({
  accent = "cyan",
  variant = "default",
  children,
}: {
  accent?: Accent;
  variant?: "default" | "on-light";
  children: ReactNode;
}) {
  const ink =
    variant === "on-light" ? "text-slate-950" : accentPillInk[accent];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ring-1",
        accentPillSurface[accent],
        ink,
      )}
    >
      {children}
    </span>
  );
}

export function CodePanel({
  accent = "cyan",
  title,
  code,
  footer,
}: CodePanelProps) {
  return (
    <Panel accent={accent} className="h-full">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-xl tracking-tight text-white">
            {title}
          </h3>
          <AccentTag accent={accent}>snippet</AccentTag>
        </div>
        <pre className="overflow-x-auto rounded-[1.5rem] border border-white/10 bg-black/30 p-5 font-mono text-sm leading-7 text-slate-100">
          <code>{code}</code>
        </pre>
        {footer ? <p className="text-sm leading-6 text-slate-300">{footer}</p> : null}
      </div>
    </Panel>
  );
}

export function LabLink({ href, title, route, description }: LabLinkProps) {
  return (
    <Link
      href={href}
      className="group rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)] transition-all hover:-translate-y-1 hover:border-brand-cyan/40 hover:shadow-[0_24px_60px_-30px_rgba(34,211,238,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
    >
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
          {route}
        </p>
        <h3 className="font-display text-xl tracking-tight text-slate-950 group-hover:text-brand-blue">
          {title}
        </h3>
        <p className="text-sm leading-7 text-slate-700">{description}</p>
      </div>
    </Link>
  );
}

export function PageFrame({
  eyebrow,
  title,
  description,
  children,
}: PageFrameProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(217,70,239,0.16),transparent_24%),linear-gradient(180deg,rgba(15,23,42,0.9),rgba(2,6,23,1))]" />
      <div className="relative mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-slate-950/82 p-6 shadow-[0_25px_80px_-32px_rgba(34,211,238,0.35)] backdrop-blur sm:p-8">
        <div className="space-y-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-[0.24em] text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
          >
            Voltar para a landing page
          </Link>
          <div className="space-y-4">
            <p className="font-mono text-sm uppercase tracking-[0.3em] text-cyan-200">
              {eyebrow}
            </p>
            <h1 className="max-w-3xl font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              {description}
            </p>
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}
