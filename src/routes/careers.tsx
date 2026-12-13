import { createFileRoute } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { ArrowUpRight } from "lucide-react";
import { NextStep } from "../components/PageShell";
export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers & Internships — Axiom" },
      {
        name: "description",
        content:
          "Open internship and leadership roles at Axiom — marketing, outreach, curriculum, engineering, and more.",
      },
    ],
  }),
  component: CareersPage,
});

const roles = [
  {
    t: "Marketing Intern",
    team: "Growth",
    loc: "Remote",
    time: "Part-time",
    d: "Shape Axiom's voice across channels. Write, design, and support student outreach campaigns.",
  },
  {
    t: "Outreach Intern",
    team: "Community",
    loc: "Remote",
    time: "Part-time",
    d: "Build relationships with schools, clubs, and educators across regions.",
  },
  {
    t: "Research Reviewer",
    team: "Editorial",
    loc: "Remote",
    time: "Flexible",
    d: "Evaluate student submissions for rigor, originality, and clarity.",
  },
  {
    t: "Curriculum Developer",
    team: "Education",
    loc: "Remote",
    time: "Part-time",
    d: "Author and refine the Foundations curriculum modules with our education leads.",
  },
  {
    t: "Web Developer",
    team: "Engineering",
    loc: "Remote",
    time: "Part-time",
    d: "Build the next iteration of axiom.org, our database, and student dashboards.",
  },
  {
    t: "HR & Recruitment",
    team: "Operations",
    loc: "Remote",
    time: "Part-time",
    d: "Support hiring cycles, onboarding, and team operations for a remote student organization.",
  },
  {
    t: "Social Media Manager",
    team: "Growth",
    loc: "Remote",
    time: "Flexible",
    d: "Run Axiom's social presence — content, community, and creator partnerships.",
  },
  {
    t: "Research Team Lead",
    team: "Research",
    loc: "Remote",
    time: "Semester",
    d: "Lead an interdisciplinary student research group from question to publication.",
  },
];

function CareersPage() {
  return (
    <>
      <CmsPageHero
        pageKey="careers"
        eyebrow="Careers and internships"
        fallbackTitle="Work with Axiom."
        fallbackTitleText="Work with Axiom."
        fallbackSub="Join our remote student team. Help build a course, connect with schools, or lead a research group."
      />
      <div className="wrap listing">
        {roles.map((role) => (
          <a
            key={role.t}
            href={`mailto:axiomresearchteam@gmail.com?subject=${encodeURIComponent("Application for " + role.t)}`}
          >
            <div>
              <h2>{role.t}</h2>
              <small>
                {role.team} · {role.loc} · {role.time}
              </small>
            </div>
            <div>
              <p>{role.d}</p>
              <span className="text-link mt-2">
                Apply by email <ArrowUpRight size={16} />
              </span>
            </div>
          </a>
        ))}
      </div>
      <div id="apply">
        <NextStep title="Have another role in mind?">
          <a className="text-link" href="mailto:axiomresearchteam@gmail.com">
            axiomresearchteam@gmail.com
          </a>
        </NextStep>
      </div>
    </>
  );
}
