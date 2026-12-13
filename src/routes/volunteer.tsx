import { createFileRoute, Link } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { More, NextStep } from "../components/PageShell";
import { CourseLink } from "../components/CourseLink";
export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Volunteer — Axiom" },
      {
        name: "description",
        content:
          "Volunteer with Axiom — reviewers, ambassadors, mentors, and leadership pathways for students who want to give back.",
      },
    ],
  }),
  component: VolunteerPage,
});

const roles = [
  {
    t: "Research Reviewer",
    d: "Read and evaluate student submissions for rigor, originality, and clarity. Training provided.",
    hrs: "20-40 hrs / semester",
  },
  {
    t: "Peer Mentor",
    d: "Support newer Foundations students through their first research projects.",
    hrs: "30-50 hrs / semester",
  },
  {
    t: "Student Ambassador",
    d: "Run an Axiom chapter at your school. Organize workshops, recruit, build community.",
    hrs: "Flexible",
  },
  {
    t: "Leadership Pathway",
    d: "Step into program lead, regional coordinator, or core team roles after 1+ semester active.",
    hrs: "Application-based",
  },
];

function VolunteerPage() {
  return (
    <>
      <CmsPageHero
        pageKey="volunteer"
        eyebrow="Volunteer"
        fallbackTitle="Share what you know."
        fallbackTitleText="Share what you know."
        fallbackSub="Help another student get started, review a paper, or bring Axiom to your school. Choose a role that fits your schedule."
      />
      <div className="wrap listing">
        {roles.map((role) => (
          <article key={role.t}>
            <div>
              <h2>{role.t}</h2>
              <small>{role.hrs}</small>
            </div>
            <p>{role.d}</p>
          </article>
        ))}
        <p className="prose-copy">
          Axiom documents and signs volunteer service hours for school and college applications.
        </p>
        <div className="actions !justify-start">
          <Link to="/contact" className="action">
            Apply to volunteer
          </Link>
          <More to="/careers">See all roles</More>
        </div>
      </div>
      <NextStep title="Already a volunteer?">
        <CourseLink className="text-link">Sign in to Research Foundations</CourseLink>
      </NextStep>
    </>
  );
}
