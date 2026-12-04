import { CalendarDays } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { ActionLink, PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import discoveryImage from "@/assets/stem-discovery.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Activities | Uzo Muta STEM" },
      { name: "description", content: "Ask about upcoming STEM camps, workshops and special activities from Uzo Muta STEM." },
      { property: "og:title", content: "Events & Activities | Uzo Muta STEM" },
      { property: "og:description", content: "Connect with Uzo Muta STEM for details about upcoming learning activities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <SiteLayout page="events">
      <div className="site-content">
        <PageIntro eyebrow="Events & activities" title="Make a day of discovery." description="Camps, workshops and special events offer focused time to make, explore and solve together. Ask us what’s coming up for your group." image={{ src: discoveryImage, alt: "A hands-on science activity for young learners" }}>
          <ActionLink to="/contact">Ask about upcoming dates</ActionLink>
        </PageIntro>
      </div>
      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="What might be next" title="A shared question can start anywhere." description="Upcoming dates and locations are not listed here yet. Contact Uzo Muta STEM to ask about current activities and availability." />
          <div className="event-list">
            {[
              { title: "STEM workshops", description: "Project-based sessions built around a theme, question or shared interest." },
              { title: "Seasonal camps", description: "A chance to explore creative challenges and experiments together." },
              { title: "Special events", description: "Focused learning experiences for schools, families and community groups." },
            ].map((event) => (
              <article className="event-list__item" key={event.title}>
                <span className="event-list__mark"><CalendarDays aria-hidden="true" /></span>
                <div><h3>{event.title}</h3><p>{event.description}</p></div>
                <Link className="text-link" to="/contact">Ask us <span className="sr-only">about {event.title}</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}