import { useLocation } from "@tanstack/react-router";
import { COURSE_MODULES } from "../data/modules";
export function Syllabus() {
  const hash = useLocation({ select: (state) => state.hash });
  return (
    <section id="syllabus" className="wrap reading">
      <h2 className="section-title mb-7">Curriculum</h2>
      {COURSE_MODULES.map((unit) => (
        <details className="disclosure" key={unit.id} id={unit.id} open={hash === unit.id}>
          <summary>
            <span className="context w-14">Unit {unit.number}</span>
            <span className="flex-1">{unit.title}</span>
          </summary>
          <div className="sm:ml-[72px]">
            <h3 className="text-lg mb-2">{unit.tagline}</h3>
            <p>{unit.summary}</p>
            <p className="!text-base">
              {unit.estimatedMinutes} min of reading · {unit.sections.length} sections
            </p>
          </div>
        </details>
      ))}
    </section>
  );
}
