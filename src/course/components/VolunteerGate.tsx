import { BrandLoading } from "../../components/BrandLoading";
import type { ReactNode } from "react";
import { useCourse } from "../context/CourseProvider";
import { VolunteerAccessScreen } from "./VolunteerAccessScreen";
import { VolunteerIdentifyScreen } from "./VolunteerIdentifyScreen";

export function VolunteerGate({ children }: { children: ReactNode }) {
  const { accessGranted, volunteer, loading, progress } = useCourse();

  if (!accessGranted) {
    return <VolunteerAccessScreen />;
  }

  if (!volunteer) {
    return <VolunteerIdentifyScreen />;
  }

  if (loading || !progress) {
    return <BrandLoading message="Loading your course..." />;
  }

  return <>{children}</>;
}
