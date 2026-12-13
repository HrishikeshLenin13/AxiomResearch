import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/PageShell";
import { More } from "../components/PageShell";
export const Route = createFileRoute("/founders")({
  head: () => ({
    meta: [
      { title: "Founders — Axiom" },
      { name: "description", content: "Meet the student team behind Axiom." },
    ],
  }),
  component: FoundersPage,
});

function FoundersPage() {
  return (
    <>
      <PageHero
        eyebrow="Founders"
        title="The students behind Axiom."
        sub="Founder profiles and stories will be available in summer 2027."
      />
      <section className="wrap reading text-center pb-24">
        <More to="/about">Read how Axiom started</More>
        <img
          src="/images/library.webp"
          className="editorial-image mt-12 max-h-96"
          alt="A study group at a library table"
        />
      </section>
    </>
  );
}
