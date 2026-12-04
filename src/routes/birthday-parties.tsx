import { createFileRoute } from "@tanstack/react-router";

import { InquiryForm } from "@/components/site/LeadForms";
import { PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import roboticsImage from "@/assets/stem-robotics.jpg";

export const Route = createFileRoute("/birthday-parties")({
  head: () => ({
    meta: [
      { title: "STEM Birthday Parties | Uzo Muta STEM" },
      { name: "description", content: "Plan a hands-on STEM birthday celebration with a custom inquiry for preferred dates, age, group size and activity ideas." },
      { property: "og:title", content: "STEM Birthday Parties | Uzo Muta STEM" },
      { property: "og:description", content: "Share your celebration ideas and ask about a STEM birthday experience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BirthdayPage,
});

function BirthdayPage() {
  return (
    <SiteLayout page="birthday">
      <div className="site-content">
        <PageIntro eyebrow="STEM birthday parties" title="A celebration with a spark." description="Bring friends together around a hands-on project, experiment or building challenge. Share your ideas and the details you have in mind." image={{ src: roboticsImage, alt: "Children collaborating on a colorful robotics project" }} />
        <section className="section-block section-block--compact">
          <div className="form-layout">
            <div className="story-copy">
              <p className="section-eyebrow">Make it your own</p>
              <h2>Tell us about the day.</h2>
              <p>Let us know your preferred date, the child’s age, expected group size and activities you have in mind.</p>
              <p>Party details and availability can be discussed after your inquiry.</p>
            </div>
            <InquiryForm birthday />
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}