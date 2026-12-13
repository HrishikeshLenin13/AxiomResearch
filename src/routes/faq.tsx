import { createFileRoute } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { More, NextStep } from "../components/PageShell";
export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Axiom" },
      {
        name: "description",
        content:
          "Common questions about Axiom programs, volunteer hours, publishing, and membership.",
      },
    ],
  }),
  component: FaqPage,
});

const groups = [
  {
    title: "Getting started",
    items: [
      {
        q: "What is Axiom?",
        a: "Axiom is a student-led nonprofit helping high school students learn academic research through structured programs, mentorship, and open publishing.",
      },
      {
        q: "Can beginners join?",
        a: "Yes. The Research Foundations program is built for students with zero prior research experience.",
      },
      {
        q: "Is this free?",
        a: "Yes. All core Axiom programs are free for participating students.",
      },
    ],
  },
  {
    title: "Programs & publishing",
    items: [
      {
        q: "Do students actually publish papers?",
        a: "Students can submit work to journals individually or with a team. The Open Research Database will open after the first papers pass review.",
      },
      {
        q: "How does peer review work?",
        a: "Trained student reviewers and mentors evaluate submissions for rigor, originality, and clarity before publication.",
      },
      {
        q: "Are mentors guaranteed?",
        a: "Foundations students receive program-level mentorship. Mentored Research participants are paired 1:1 after admission.",
      },
    ],
  },
  {
    title: "Volunteering & hours",
    items: [
      {
        q: "How are volunteer hours awarded?",
        a: "Hours are awarded for program completion, reviewer work, leadership roles, and research contributions.",
      },
      {
        q: "How can I volunteer?",
        a: "Visit Volunteer or Careers to apply for a reviewer, ambassador, mentor, or operations role.",
      },
    ],
  },
];

function FaqPage() {
  return (
    <>
      <CmsPageHero
        pageKey="faq"
        eyebrow="FAQ"
        fallbackTitle="How can we help?"
        fallbackTitleText="How can we help?"
        fallbackSub="Find answers about the course, mentorship, and volunteering."
      />
      <div className="wrap reading pb-20 space-y-14">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="panel-title mb-3">{group.title}</h2>
            {group.items.map((item) => (
              <details key={item.q} className="disclosure">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </section>
        ))}
      </div>
      <NextStep title="Still have a question?">
        <More to="/contact">Contact the team</More>
      </NextStep>
    </>
  );
}
