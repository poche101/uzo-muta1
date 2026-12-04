import { ArrowRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import { programs } from "@/lib/site-data";
import discoveryImage from "@/assets/stem-discovery.jpg";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "STEM Programs & Services | Uzo Muta STEM" },
      { name: "description", content: "Explore after-school STEM, camps, workshops, engineering challenges, science experiments and customized learning experiences." },
      { property: "og:title", content: "STEM Programs & Services | Uzo Muta STEM" },
      { property: "og:description", content: "Find a hands-on learning experience for your child, school or community group." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <SiteLayout page="programs">
      <div className="site-content">
        <PageIntro eyebrow="Programs & services" title="A little something to discover." description="Choose a learning experience or tell us what your group is hoping to explore. Program details such as dates, locations and pricing can be discussed directly." image={{ src: discoveryImage, alt: "Young learners exploring a guided science activity" }} />
      </div>
      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Explore the possibilities" title="Many ways to make an idea real." description="Each program gives learners a chance to explore through creative, hands-on activity." />
          <div className="program-grid">
            {programs.map((program) => (
              <article className="program-card" key={program.slug}>
                <div className="program-card__image"><img src={program.image} alt={program.imageAlt} loading="lazy" /></div>
                <div className="program-card__body">
                  <p className="program-card__category">{program.category}</p>
                  <h3>{program.name}</h3>
                  <p>{program.summary}</p>
                  <Link className="program-card__link" to={program.slug === "birthday-parties" ? "/birthday-parties" : "/register"}>
                    {program.slug === "birthday-parties" ? "Plan a party" : "Ask about this program"}<ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}