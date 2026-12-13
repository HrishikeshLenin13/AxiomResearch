import { createFileRoute } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { More } from "../components/PageShell";
export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs — Axiom" },
      {
        name: "description",
        content:
          "Foundations, Mentored Research, Collaborative Teams, and the Open Research Database — the four programs of Axiom.",
      },
    ],
  }),
  component: ProgramsPage,
});

const programs = [
  {
    title: "Research Foundations",
    desc: "A complete curriculum on the craft of research — methodology, academic writing, citations, literature reviews, hypothesis design, experimentation, and the peer-review process.",
    points: [
      "Live workshops and self-paced modules",
      "Capstone project with mentor feedback",
      "Volunteer hours awarded on completion",
      "No prerequisites — open to all students",
    ],
  },
  {
    title: "Mentored Research",
    desc: "Selective, application-based program pairing accepted students with professors, graduate researchers, and senior mentors to pursue advanced original projects.",
    points: [
      "1:1 mentorship across 4-6 months",
      "Original research, not coursework",
      "Submission support to academic journals",
      "Letters of recommendation for top contributors",
    ],
  },
  {
    title: "Collaborative Research Teams",
    desc: "Peer-led, interdisciplinary research groups. Build accountability, run internal peer review, and pursue collaborative publishing as a team.",
    points: [
      "Cross-country, cross-discipline teams",
      "Structured peer-review cadence",
      "Team-authored publications",
      "Leadership pathways for team leads",
    ],
  },
  {
    title: "Open Research Database",
    desc: "Our planned archive will make peer-reviewed student papers freely available to readers everywhere.",
    points: [
      "Free and permanently open access",
      "Trained reviewer pool",
      "Tagging by field and methodology",
      "Persistent identifiers for every paper",
    ],
  },
];

function ProgramsPage() {
  return (
    <>
      <CmsPageHero
        pageKey="programs"
        eyebrow="Programs"
        fallbackTitle="Find your next step."
        fallbackTitleText="Find your next step."
        fallbackSub="Learn the basics, bring your own project to a mentor, or work alongside other students."
      />
      <div className="wrap listing">
        {programs.map((program, i) => (
          <section key={program.title}>
            <h2>{program.title}</h2>
            <div>
              <p>{program.desc}</p>
              <ul className="my-5 pl-5 list-disc space-y-1">
                {program.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-6">
                {i === 0 && <More to="/course">See curriculum</More>}
                {i === 3 && <More to="/research">Archive status</More>}
                <More to="/volunteer">Get involved</More>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
