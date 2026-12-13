import { createFileRoute } from "@tanstack/react-router";
import { CmsPageHero } from "../components/CmsPageHero";
import { ArrowUpRight } from "lucide-react";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Axiom" },
      {
        name: "description",
        content:
          "Get in touch with the Axiom team — partnerships, press, volunteering, or student questions.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <CmsPageHero
        pageKey="contact"
        eyebrow="Contact"
        fallbackTitle="Get in touch."
        fallbackTitleText="Get in touch."
        fallbackSub="Ask a question, apply to volunteer, or tell us about a partnership."
      />
      <div className="wrap reading pb-24">
        <section className="bg-muted rounded-2xl p-8 md:p-12 text-center">
          <h2 className="panel-title">Contact the team</h2>
          <p className="contact-copy mt-3">We typically reply within 48 hours.</p>
          <a
            className="action mt-6 gap-1"
            href="https://tally.so/r/gDJLWP"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open contact form <ArrowUpRight size={17} aria-hidden />
          </a>
        </section>
        <div className="text-center mt-12">
          <p className="contact-copy">For press and general inquiries</p>
          <a className="text-link" href="mailto:axiomresearchteam@gmail.com">
            axiomresearchteam@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
