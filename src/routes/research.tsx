import { createFileRoute } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { More, NextStep } from "../components/PageShell";
export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research Database — Axiom" },
      {
        name: "description",
        content:
          "An open, peer-reviewed archive of student research from across the Axiom network.",
      },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <>
      <CmsPageHero
        pageKey="research"
        eyebrow="Research"
        fallbackTitle="Explore student research."
        fallbackTitleText="Explore student research."
        fallbackSub="Study a question with a mentor, join a research team, or learn how student papers are reviewed."
      />
      <section className="wrap split feature !pt-0">
        <img src="/images/glacier.webp" alt="The edge of a glacier in a mountain valley" />
        <div>
          <h2>Start with a question.</h2>
          <p>
            How has this glacier changed over time? To investigate, you could compare photographs
            taken in the same season across several years. What would you measure, and how would you
            account for different camera angles?
          </p>
          <More to="/programs">Explore research opportunities</More>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Open Research Database</h2>
          <div>
            <p>
              The archive will open when the first student papers have passed peer review. Reviewers
              check the evidence, clarity, and originality of each submission.
            </p>
            <More to="/volunteer">Become a reviewer</More>
          </div>
        </div>
      </section>
      <NextStep title="Have a project in mind?">
        <More to="/contact">Talk to the team</More>
      </NextStep>
    </>
  );
}
