import { Link } from "@tanstack/react-router";
import { CourseHeader } from "./CourseHeader";
import { Syllabus } from "./Syllabus";
import { COURSE_ESTIMATED_LABEL } from "../data/modules";

export function CourseLanding() {
  return (
    <>
      <CourseHeader user={null} showCourseBadge={false} />
      <main className="pb-20">
        <header className="page-intro wrap">
          <p className="context">{COURSE_ESTIMATED_LABEL}</p>
          <h1>Research Foundations</h1>
          <p className="lead">
            Learn to turn a rough idea into a paper. Each unit includes a lesson, key terms, and a
            timed multiple-choice quiz.
          </p>
          <div className="actions">
            <Link className="action" to="/learn/dashboard">
              Begin the course
            </Link>
            <a className="text-link" href="#syllabus">
              View curriculum
            </a>
          </div>
        </header>
        <Syllabus />
        <section className="wrap reading mt-16">
          <h2 className="panel-title">Quizzes and grading</h2>
          <p className="prose-copy !max-w-none">
            Pass each quiz with at least 80% to unlock the next unit. After your first attempt, the
            highest recorded score for a retake is 80%. Finish with the final exam, then submit the
            course from your dashboard.
          </p>
          <Link to="/learn/dashboard" className="text-link mt-5">
            Open the dashboard
          </Link>
        </section>
      </main>
    </>
  );
}
