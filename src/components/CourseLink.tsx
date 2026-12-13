import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { getCourseEntryUrl, isExternalCourseUrl } from "../lib/course-entry";

export function CourseLink({ className, children }: { className?: string; children: ReactNode }) {
  return isExternalCourseUrl() ? (
    <a href={getCourseEntryUrl()} className={className}>
      {children}
    </a>
  ) : (
    <Link to="/learn" className={className}>
      {children}
    </Link>
  );
}
