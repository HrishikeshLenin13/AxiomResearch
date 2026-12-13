import { createFileRoute } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { More, NextStep } from "../components/PageShell";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Axiom" },
      {
        name: "description",
        content:
          "The story, mission, and vision behind Axiom — a student-led nonprofit democratizing research.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <CmsPageHero
        pageKey="about"
        eyebrow="About Axiom"
        fallbackTitle="Built by students, for students."
        fallbackTitleText="Built by students, for students."
        fallbackSub="Our first research group started with friends helping each other read papers and write hypotheses."
      />
      <div className="wrap">
        <img
          className="editorial-image aspect-[2.8] max-h-[460px]"
          src="/images/library.webp"
          alt="Students reading together in a library"
        />
      </div>
      <section className="wrap split">
        <h2>Why we started Axiom</h2>
        <div>
          <p className="mt-0">
            When we were looking for our first research projects, where we lived and who we knew
            seemed to matter more than the questions we wanted to ask.
          </p>
          <p>
            We started Axiom to give high school students a place to learn the methods, meet peers,
            and get feedback from mentors. Our core programs are free.
          </p>
          <p>
            Students now work together on research projects. Our next steps are to grow local
            chapters and build an open archive of student papers.
          </p>
          <More to="/founders">Meet the founders</More>
        </div>
      </section>
      <NextStep title="Find your place at Axiom.">
        <More to="/programs">Explore programs</More>
        <More to="/volunteer">Become a volunteer</More>
      </NextStep>
    </>
  );
}
