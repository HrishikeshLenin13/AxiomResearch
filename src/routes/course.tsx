import { createFileRoute } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { CourseLink } from "../components/CourseLink";
import { More } from "../components/PageShell";
import { Syllabus } from "../course/components/Syllabus";

export const Route = createFileRoute("/course")({
  head: () => ({ meta: [{ title: "Research Foundations — AxiomResearch" }] }),
  component: CoursePreviewPage,
});
function CoursePreviewPage() {
  return (
    <>
      <CmsPageHero
        pageKey="course"
        eyebrow="Volunteer training"
        fallbackTitle="Research Foundations"
        fallbackTitleText="Research Foundations"
        fallbackSub="Learn to evaluate sources, design a study, and write a paper in eight self-paced units for high school students."
      />
      <div className="actions !mt-0 mb-16">
        <CourseLink className="action">Enter the course</CourseLink>
        <More to="/volunteer">Become a volunteer</More>
      </div>
      <div className="wrap reading mb-16">
        <img
          className="w-full object-cover h-[clamp(200px,26vw,340px)] rounded-2xl"
          alt="A sample tray in a laboratory"
          src="/images/lab.webp"
        />
      </div>
      <Syllabus />
      <div className="wrap reading my-16 md:my-24">
        <h2 className="panel-title">How the course works</h2>
        <p className="prose-copy !max-w-none">
          Use your volunteer access password to begin. Score at least 80% on each timed quiz to
          unlock the next lesson. After all eight units, take the final exam and submit your course.
        </p>
        <CourseLink className="text-link mt-4">Open Research Foundations</CourseLink>
      </div>
    </>
  );
}
