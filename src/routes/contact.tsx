import { Mail } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { InquiryForm } from "@/components/site/LeadForms";
import { PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import discoveryImage from "@/assets/stem-discovery.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Uzo Muta STEM" },
      { name: "description", content: "Send Uzo Muta STEM a question about programs, school partnerships, community activities or a celebration." },
      { property: "og:title", content: "Contact Uzo Muta STEM" },
      { property: "og:description", content: "Get in touch with Uzo Muta STEM about hands-on learning experiences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout page="contact">
      <div className="site-content">
        <PageIntro eyebrow="Contact us" title="What are you curious about?" description="Ask about a program, share a partnership idea or tell us what your group would like to explore." image={{ src: discoveryImage, alt: "Students sharing a guided science activity" }} />
        <section className="section-block section-block--compact">
          <div className="contact-layout">
            <div className="story-copy">
              <p className="section-eyebrow">We’d love to hear from you</p>
              <h2>Let’s start a conversation.</h2>
              <p>Send a note with a little context and the Uzo Muta STEM team can follow up with you.</p>
              <div className="contact-list">
                <a href="mailto:joynereke@gmail.com"><Mail aria-hidden="true" /> joynereke@gmail.com</a>
                <a href="https://www.instagram.com/uzomutastemprogram" target="_blank" rel="noreferrer">Instagram · @uzomutastemprogram</a>
              </div>
            </div>
            <InquiryForm />
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}