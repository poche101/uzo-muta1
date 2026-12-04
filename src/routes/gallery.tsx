import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteLayout, SectionHeading } from "@/components/site/SiteLayout";
import discoveryImage from "@/assets/stem-discovery.jpg";
import heroImage from "@/assets/stem-hero.jpg";
import roboticsImage from "@/assets/stem-robotics.jpg";

const galleryImages = [
  { src: heroImage, alt: "A group of learners working together on a small robotics project", caption: "Building and testing ideas" },
  { src: discoveryImage, alt: "Young learners observing a colorful experiment", caption: "Noticing what changes" },
  { src: roboticsImage, alt: "Children collaborating around a wheeled engineering model", caption: "Making something move" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "STEM Learning Gallery | Uzo Muta STEM" },
      { name: "description", content: "Explore illustrative moments from the kinds of hands-on STEM learning experiences Uzo Muta offers." },
      { property: "og:title", content: "STEM Learning Gallery | Uzo Muta STEM" },
      { property: "og:description", content: "Ideas take shape through experiments, robotics and collaborative building." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <SiteLayout page="gallery">
      <div className="site-content">
        <PageIntro eyebrow="A feel for the learning" title="Imagine, make, explore." description="These illustrative moments reflect the kinds of creative STEM activities young learners can explore: building, observing and trying ideas together." image={{ src: heroImage, alt: "A small group working on a wheeled engineering model" }} />
      </div>
      <section className="section-block section-block--compact">
        <div className="site-content">
          <SectionHeading eyebrow="Hands-on ideas" title="There’s more than one way to find out." description="From a first experiment to a working model, each activity invites another question." />
          <div className="photo-grid">
            {galleryImages.map((item) => (
              <figure className="photo-tile" key={item.caption}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}