import { ArrowDown, ArrowRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { SiteLayout, ActionLink, SectionHeading } from "@/components/site/SiteLayout";
import { HeroSlider } from "@/components/site/HeroSlider";
import { programs } from "@/lib/site-data";
import discoveryImage from "@/assets/stem-discovery.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Uzo Muta STEM | Hands-On STEM Learning" },
      { name: "description", content: "Hands-on STEM enrichment where young learners ask questions, build ideas and discover what they can do." },
      { property: "og:title", content: "Uzo Muta STEM | Hands-On STEM Learning" },
      { property: "og:description", content: "A hands-on path to learn, make and explore science, technology, engineering and math." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout page="home">
      <HeroSlider />

      <div className="home-ribbon" aria-label="How learning happens">
        <div className="home-ribbon__inner">
          <div className="home-ribbon__item"><span className="home-ribbon__number">01</span><span>Start with a question</span></div>
          <div className="home-ribbon__item"><span className="home-ribbon__number">02</span><span>Make an idea tangible</span></div>
          <div className="home-ribbon__item"><span className="home-ribbon__number">03</span><span>Keep experimenting</span></div>
        </div>
      </div>

      <section className="section-block">
        <div className="site-content">
          <SectionHeading
            eyebrow="Find your next discovery"
            title="Learning that comes to life"
            description="From after-school activities to creative workshops, each experience starts with curiosity and grows through doing."
            action={<ActionLink to="/programs" variant="outline">All programs</ActionLink>}
          />
          <div className="program-grid">
            {programs.slice(0, 4).map((program) => (
              <article className="program-card" key={program.slug}>
                <div className="program-card__image"><img src={program.image} alt={program.imageAlt} loading="lazy" /></div>
                <div className="program-card__body">
                  <p className="program-card__category">{program.category}</p>
                  <h3>{program.name}</h3>
                  <p>{program.summary}</p>
                  <Link className="program-card__link" to="/register">Ask about this program <ArrowRight aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block forest-band">
        <div className="site-content">
          <SectionHeading
            eyebrow="A little room to wonder"
            title="The joy is in the trying"
            description="A hands-on approach gives ideas somewhere to go—and gives every learner another reason to stay curious."
          />
          <div className="steps-grid">
            {[
              { number: "01", title: "Ask", copy: "Begin with a question worth exploring." },
              { number: "02", title: "Make", copy: "Turn a thought into a model, experiment or new approach." },
              { number: "03", title: "Discover", copy: "Test, adjust and notice what happens next." },
            ].map((step) => (
              <article key={step.number}>
                <span className="steps-grid__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-content story-layout">
          <div className="story-image"><img src={discoveryImage} alt="Young learners exploring a colorful science experiment" loading="lazy" /></div>
          <div className="story-copy">
            <p className="section-eyebrow">Made for curious minds</p>
            <h2>Big ideas can start small.</h2>
            <p>Uzo Muta STEM brings science, technology, engineering and math into practical, creative experiences for young learners.</p>
            <p>Whether you are a parent, school or community partner, we would love to hear what your group is curious about.</p>
            <Link className="text-link" to="/contact">Start a conversation <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section-block section-block--compact">
        <div className="site-content callout-band">
          <h2>Have a question, a group or a celebration in mind?</h2>
          <div className="flex flex-wrap gap-3">
            <ActionLink to="/contact">Get in touch</ActionLink>
            <ActionLink to="/birthday-parties" variant="outline">Birthday parties</ActionLink>
          </div>
        </div>
      </section>
      <div className="sr-only"><ArrowDown aria-hidden="true" /></div>
    </SiteLayout>
  );
}