import { createFileRoute, Link } from "@tanstack/react-router";
import { AxiomLogo } from "../components/AxiomLogo";
import { ResearchGallery } from "../components/ResearchGallery";
import { More } from "../components/PageShell";
import { useWebsitePageContent } from "../hooks/useWebsitePageContent";
import { COURSE_MODULE_META } from "../course/data/module-meta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AxiomResearch — Research for high school students" },
      {
        name: "description",
        content:
          "Axiom helps high school students learn research methods, work with peers, and share their findings.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const cms = useWebsitePageContent("home", {
    title: "Research starts with curiosity.",
    sub: "Learn how to ask better questions, work with other students, and share your own research.",
  });
  return (
    <>
      <header className="hero wrap">
        <AxiomLogo className="hero-proof" size={76} animation="loop" decorative />
        <h1>{cms.title}</h1>
        <p className="lead">{cms.sub}</p>
        <div className="actions">
          <Link to="/course" className="action">
            Get started
          </Link>
          <More to="/research">Explore research</More>
        </div>
      </header>
      <ResearchGallery />
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Research Foundations</h2>
            <p>
              Follow a question from your first search for evidence to the final draft of a paper.
              Start with the basics and build your skills across {COURSE_MODULE_META.length}{" "}
              self-paced units.
            </p>
            <More to="/course">Explore the curriculum</More>
          </div>
          <ol className="unit-preview" aria-label="First four units">
            {COURSE_MODULE_META.slice(0, 4).map((unit) => (
              <li key={unit.id}>
                <Link to="/course" hash={unit.id}>
                  <span>Unit {unit.number}</span>
                  {unit.title}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap split feature">
        <img
          src="/images/lab.webp"
          loading="lazy"
          width="1200"
          height="900"
          alt="A pipette above a row of sample wells"
        />
        <div>
          <h2>Research opportunities</h2>
          <p>
            Bring a question to a mentor or work on it with a small team. Compare methods, give
            feedback on drafts, and decide what the evidence supports.
          </p>
          <More to="/programs">Find a program</More>
        </div>
      </section>
      <section className="community wrap">
        <h2>Meet the Axiom community.</h2>
        <p>
          High school students run Axiom. Some review papers. Others mentor beginners or start a
          chapter at their school.
        </p>
        <div className="actions">
          <More to="/volunteer">Volunteer with us</More>
          <More to="/careers">Browse open roles</More>
          <More to="/about">Our story</More>
        </div>
      </section>
    </>
  );
}
