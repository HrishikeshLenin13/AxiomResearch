import { Link } from "@tanstack/react-router";
import { Wordmark } from "./Navbar";
import { CourseLink } from "./CourseLink";

const groups = [
  [
    "Learn",
    [
      ["/course", "Research Foundations"],
      ["/programs", "Programs"],
      ["/research", "Research archive"],
    ],
  ],
  [
    "Get involved",
    [
      ["/join", "Join Axiom"],
      ["/volunteer", "Volunteer"],
      ["/careers", "Careers and internships"],
    ],
  ],
  [
    "About",
    [
      ["/about", "Our story"],
      ["/founders", "Founders"],
      ["/faq", "FAQ"],
      ["/contact", "Contact"],
    ],
  ],
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Wordmark />
            <p>A student-led nonprofit helping high school students learn how to do research.</p>
            <a href="mailto:axiomresearchteam@gmail.com">axiomresearchteam@gmail.com</a>
          </div>
          {groups.map(([title, items]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              {items.map(([to, label]) => (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ))}
              {title === "Learn" && <CourseLink>Course sign in</CourseLink>}
            </nav>
          ))}
        </div>
        <div className="footer-base">© {new Date().getFullYear()} Axiom Research Initiative</div>
      </div>
    </footer>
  );
}
