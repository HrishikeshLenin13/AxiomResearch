import { createFileRoute, redirect } from "@tanstack/react-router";
import { CourseModuleShell } from "../../../course/components/CourseModuleShell";

export const Route = createFileRoute("/learn/modules")({
  beforeLoad: ({ location }) => {
    if (location.pathname.replace(/\/$/, "") === "/learn/modules")
      throw redirect({ to: "/learn/dashboard" });
  },
  component: ModulesLayout,
});

function ModulesLayout() {
  return <CourseModuleShell />;
}
