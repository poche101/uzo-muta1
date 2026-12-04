import { createFileRoute } from "@tanstack/react-router";

import { ActionLink, PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import { learningNotes } from "@/lib/site-data";
import discoveryImage from "@/assets/stem-discovery.jpg";

export const Route = createFileRoute("/learning")({
  head: () => ({
    meta: [
      { title: "Learning Notes | Uzo Muta STEM" },
      { name: "description", content: "Short ideas for creative STEM learning, design thinking and experiments at home." },
      { property: "og:title", content: "Learning Notes | Uzo Muta STEM" },
      { property: "og:description", content: "Explore simple ideas that make room for questions, experiments and discovery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningPage,
});

function LearningPage() {
  return (
    <SiteLayout page="learning">
      <div className="site-content">
        <PageIntro eyebrow="Learning notes" title="A good question keeps going." description="Small prompts and practical ideas for making room for curiosity, creativity and discovery." image={{ src: discoveryImage, alt: "Children exploring a hands-on science activity" }} />
      </div>
      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Ideas to try" title="Make space for the next question." />
          <div className="note-grid">
            {learningNotes.map((note) => (
              <article className="note-card" key={note.number}>
                <p className="note-card__category">{note.category}</p>
                <h2>{note.title}</h2>
                <p>{note.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-block section-block--compact">
        <div className="site-content callout-band">
          <h2>Have a question about a program?</h2>
          <ActionLink to="/contact">Send us a note</ActionLink>
        </div>
      </section>
    </SiteLayout>
  );
}