import { createFileRoute } from "@tanstack/react-router";

import { ActionLink, PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import roboticsImage from "@/assets/stem-robotics.jpg";
import discoveryImage from "@/assets/stem-discovery.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Uzo Muta STEM | A Path to Learn" },
      { name: "description", content: "Learn about Uzo Muta STEM's hands-on approach to inspiring curiosity, creativity and confidence in young learners." },
      { property: "og:title", content: "About Uzo Muta STEM | A Path to Learn" },
      { property: "og:description", content: "Discover the meaning behind Uzo Muta and an approach to learning through making, testing and wondering." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout page="about">
      <div className="site-content">
        <PageIntro
          eyebrow="About Uzo Muta STEM"
          title="A path to learn, one idea at a time."
          description="Uzo Muta means “Path to Learn.” We create hands-on STEM experiences that invite young learners to explore science, technology, engineering and math with curiosity and confidence."
          image={{ src: roboticsImage, alt: "Students collaborating on a small engineering project" }}
        >
          <ActionLink to="/programs">Explore programs</ActionLink>
        </PageIntro>
      </div>

      <section className="section-block forest-band">
        <div className="site-content">
          <SectionHeading eyebrow="Learning by doing" title="Questions are a beginning." description="We make space for young learners to imagine, build, observe and improve—because the process of discovery matters as much as the answer." />
          <div className="steps-grid">
            <article><span className="steps-grid__number">01</span><h3>Curiosity</h3><p>Start with what a learner notices and wonders about.</p></article>
            <article><span className="steps-grid__number">02</span><h3>Creativity</h3><p>Make ideas tangible with materials, experiments and teamwork.</p></article>
            <article><span className="steps-grid__number">03</span><h3>Confidence</h3><p>Use testing and trying again to learn from every attempt.</p></article>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-content story-layout">
          <div className="story-copy">
            <p className="section-eyebrow">A welcoming place to explore</p>
            <h2>STEM belongs in every curious mind.</h2>
            <p>Through projects, experiments and design challenges, learners can see how classroom ideas connect to the world around them.</p>
            <p>Parents, schools and community organizations can get in touch to explore a program that fits their group.</p>
            <ActionLink to="/contact" variant="outline">Talk with us</ActionLink>
          </div>
          <div className="story-image"><img src={discoveryImage} alt="Children investigating a colorful hands-on science activity" loading="lazy" /></div>
        </div>
      </section>
    </SiteLayout>
  );
}