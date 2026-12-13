import { Link } from "@tanstack/react-router";
import { adminCategories } from "./constants";

export function AdminSidebar() {
  return (
    <aside className="lg:w-56 shrink-0 rounded-2xl bg-muted p-5 h-fit lg:sticky lg:top-6">
      <nav className="space-y-3" aria-label="Admin sections">
        {adminCategories.map((category) => (
          <div key={category.title}>
            <p className="text-sm font-semibold text-muted-foreground">{category.title}</p>
            <ul className="mt-2 flex flex-wrap lg:block">
              {category.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-xl px-3 py-2 text-sm text-foreground/80 hover:bg-white/50 hover:text-foreground transition"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link
          className="flex items-center min-h-9 text-sm text-[var(--link)] hover:underline"
          to="/admin/volunteers"
        >
          Active volunteers
        </Link>
        <Link
          className="flex items-center min-h-9 text-sm text-[var(--link)] hover:underline"
          to="/admin/volunteers/completed"
        >
          Completed courses
        </Link>
      </nav>
    </aside>
  );
}
