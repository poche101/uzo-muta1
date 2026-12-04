import { createFileRoute } from "@tanstack/react-router";

import { RegistrationForm } from "@/components/site/LeadForms";
import { PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import roboticsImage from "@/assets/stem-robotics.jpg";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Program Registration Request | Uzo Muta STEM" },
      { name: "description", content: "Send a registration request for a Uzo Muta STEM program. A parent or guardian submits the request; it is not a confirmed place." },
      { property: "og:title", content: "Program Registration Request | Uzo Muta STEM" },
      { property: "og:description", content: "Share your program interest with Uzo Muta STEM through the parent or guardian registration form." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <SiteLayout page="register">
      <div className="site-content">
        <PageIntro eyebrow="Program registration" title="Let’s get curious." description="Tell us a little about the learner and the program they’re interested in. A parent or guardian should complete this request." image={{ src: roboticsImage, alt: "Children building a small wheeled engineering project" }} />
        <section className="section-block section-block--compact">
          <div className="form-layout">
            <div className="story-copy">
              <p className="section-eyebrow">A few helpful details</p>
              <h2>Start with a request.</h2>
              <p>Share your program preference, and the Uzo Muta STEM team can follow up with current details.</p>
              <p>Submitting this form does not confirm a place or collect payment.</p>
            </div>
            <RegistrationForm />
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}