import {
  HeadContent,
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";

import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="action">
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="panel-title">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end.</p>
        <div className="mt-6 flex gap-2 justify-center">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="action"
          >
            Try again
          </button>
          <a href="/" className="text-link px-4">
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({ meta: [{ title: "AxiomResearch" }] }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const loc = useLocation();
  const hidePublicChrome =
    loc.pathname === "/admin" ||
    loc.pathname.startsWith("/admin/") ||
    loc.pathname === "/login" ||
    loc.pathname.startsWith("/learn");
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased">
      <HeadContent />
      {!hidePublicChrome && <Navbar />}
      <div id="content" tabIndex={-1} className="route-view">
        {hidePublicChrome ? (
          <Outlet />
        ) : (
          <main>
            <Outlet />
          </main>
        )}
      </div>
      {!hidePublicChrome && <Footer />}
    </div>
  );
}
