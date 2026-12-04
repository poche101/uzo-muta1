import { createFileRoute } from "@tanstack/react-router";

import { ActionLink, PageIntro, SiteLayout } from "@/components/site/SiteLayout";
import roboticsImage from "@/assets/stem-robotics.jpg";

const questions = [
  { question: "What ages can take part?", answer: "Age ranges depend on the program. Contact Uzo Muta STEM with the learner’s age and the activity you have in mind for current details." },
  { question: "How do I request a place?", answer: "A parent or guardian can send a registration request through the form. Submitting the form is not a confirmed place." },
  { question: "Do I pay when I register?", answer: "No payment is collected through the registration form. Current pricing and next steps can be discussed directly." },
  { question: "Where are programs held?", answer: "Program locations and session details have not been published here yet. Please ask about current options." },
  { question: "Can a school or community group ask about a custom activity?", answer: "Yes. Uzo Muta STEM offers customized program inquiries for schools, recreation departments and community partners." },
  { question: "Can I ask about a STEM birthday party?", answer: "Yes. The birthday inquiry form collects a preferred date, child’s age, expected group size and activity ideas." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | Uzo Muta STEM" },
      { name: "description", content: "Answers about Uzo Muta STEM program requests, age details, locations, payments and birthday inquiries." },
      { property: "og:title", content: "Frequently Asked Questions | Uzo Muta STEM" },
      { property: "og:description", content: "Find answers to common questions about programs and registration requests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <SiteLayout page="faq">
      <div className="site-content">
        <PageIntro eyebrow="Frequently asked questions" title="A few helpful answers." description="Questions about an activity, your group or the next step? Start here, or send us a note if you need more detail." image={{ src: roboticsImage, alt: "Children working together on an engineering activity" }} />
      </div>
      <section className="section-block section-block--compact">
        <div className="site-content faq-list">
          {questions.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="section-block section-block--compact">
        <div className="site-content callout-band">
          <h2>Still wondering about something?</h2>
          <ActionLink to="/contact">Contact us</ActionLink>
        </div>
      </section>
    </SiteLayout>
  );
}