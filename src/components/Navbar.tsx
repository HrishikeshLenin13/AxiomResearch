import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { AxiomLogo } from "./AxiomLogo";
import { CourseLink } from "./CourseLink";

const links = [
  ["/course", "Foundations"],
  ["/programs", "Programs"],
  ["/research", "Research"],
  ["/volunteer", "Volunteer"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export function Wordmark({ animated = false }: { animated?: boolean }) {
  return (
    <Link to="/" className="wordmark">
      <AxiomLogo variant="wordmark" size={26} animation={animated ? "intro" : "static"} />
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = useLocation({ select: (state) => state.pathname });
  useEffect(() => setOpen(false), [path]);
  return (
    <header
      className="masthead"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="wrap nav-row">
        <Wordmark animated />
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="site-menu" aria-label="Main" data-open={open}>
          {links.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              activeProps={{ "aria-current": "page" }}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <div className="mobile-extra">
            <Link to="/founders">Founders</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/join">Join Axiom</Link>
          </div>
        </nav>
        <CourseLink className="text-link">
          Sign in <ChevronRight size={14} />
        </CourseLink>
      </div>
    </header>
  );
}
