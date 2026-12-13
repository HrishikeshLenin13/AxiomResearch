import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: ReactNode;
  sub: string;
}) {
  return (
    <header className="page-intro wrap">
      <p className="context">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lead">{sub}</p>
    </header>
  );
}

export function More({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-link">
      {children}
      <ChevronRight size={18} aria-hidden />
    </Link>
  );
}

export function NextStep({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="next-step wrap">
      <h2>{title}</h2>
      <div className="actions">{children}</div>
    </section>
  );
}
