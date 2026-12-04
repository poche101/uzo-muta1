import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createInquiry, createRegistration } from "@/lib/submissions.functions";
import { inquiryInterests, inquirySchema, registrationSchema } from "@/lib/submission-schemas";
import { programs } from "@/lib/site-data";

type SubmitState = "idle" | "sending" | "success" | "error";

function readFormText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function StatusMessage({ state, kind }: { state: SubmitState; kind: "inquiry" | "registration" }) {
  if (state === "success") {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon"><Check aria-hidden="true" /></span>
        <div>
          <h3 className="font-display text-xl font-semibold">{kind === "inquiry" ? "Your note is with us." : "Your request is saved."}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {kind === "inquiry"
              ? "Thank you for reaching out to Uzo Muta STEM."
              : "Thanks for your interest. This form does not collect payment."}
          </p>
        </div>
      </div>
    );
  }

  if (state === "error") {
    return (
      <p className="form-error" role="alert">
        We couldn’t save that just now. Please try again, or email{" "}
        <a href="mailto:joynereke@gmail.com">joynereke@gmail.com</a>.
      </p>
    );
  }

  return null;
}

function FieldLabel({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return (
    <label htmlFor={htmlFor} className="form-label">
      {children}
    </label>
  );
}

export function InquiryForm({ birthday = false }: { birthday?: boolean }) {
  const submitInquiry = useServerFn(createInquiry);
  const [state, setState] = useState<SubmitState>("idle");
  const [formError, setFormError] = useState("");
  const [consent, setConsent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const ageText = readFormText(formData, "childAge");
    const countText = readFormText(formData, "participantCount");
    const interest = birthday ? "Birthday party" : readFormText(formData, "interest");
    const parsed = inquirySchema.safeParse({
      contactName: readFormText(formData, "contactName"),
      contactEmail: readFormText(formData, "contactEmail"),
      phone: readFormText(formData, "phone"),
      organization: readFormText(formData, "organization"),
      interest,
      message: readFormText(formData, "message"),
      preferredDate: readFormText(formData, "preferredDate") || undefined,
      childAge: ageText ? Number(ageText) : undefined,
      participantCount: countText ? Number(countText) : undefined,
      activityPreferences: readFormText(formData, "activityPreferences"),
      website: readFormText(formData, "website"),
    });

    if (!parsed.success) {
      setState("error");
      setFormError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }

    setState("sending");
    setFormError("");
    try {
      await submitInquiry({ data: parsed.data });
      setState("success");
      form.reset();
    } catch {
      setState("error");
      setFormError("We couldn’t save that just now. Please try again, or email us.");
    }
  }

  if (state === "success") {
    return <StatusMessage state={state} kind="inquiry" />;
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={birthday ? "birthday-website" : "inquiry-website"}>Leave this field empty</label>
        <Input id={birthday ? "birthday-website" : "inquiry-website"} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-grid">
        <div>
          <FieldLabel htmlFor={birthday ? "birthday-contact-name" : "inquiry-contact-name"}>Your name</FieldLabel>
          <Input id={birthday ? "birthday-contact-name" : "inquiry-contact-name"} name="contactName" autoComplete="name" required maxLength={120} />
        </div>
        <div>
          <FieldLabel htmlFor={birthday ? "birthday-contact-email" : "inquiry-contact-email"}>Email address</FieldLabel>
          <Input id={birthday ? "birthday-contact-email" : "inquiry-contact-email"} name="contactEmail" type="email" autoComplete="email" required maxLength={254} />
        </div>
        <div>
          <FieldLabel htmlFor={birthday ? "birthday-phone" : "inquiry-phone"}>Phone <span className="form-optional">Optional</span></FieldLabel>
          <Input id={birthday ? "birthday-phone" : "inquiry-phone"} name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
        {!birthday ? (
          <div>
            <FieldLabel htmlFor="inquiry-interest">I’m interested in</FieldLabel>
            <select id="inquiry-interest" name="interest" className="form-control" defaultValue="Program question">
              {inquiryInterests.filter((option) => option !== "Birthday party").map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        ) : null}
        {birthday ? (
          <>
            <div>
              <FieldLabel htmlFor="birthday-preferred-date">Preferred date</FieldLabel>
              <Input id="birthday-preferred-date" name="preferredDate" type="date" required />
            </div>
            <div>
              <FieldLabel htmlFor="birthday-child-age">Child’s age</FieldLabel>
              <Input id="birthday-child-age" name="childAge" type="number" min="0" step="1" inputMode="numeric" required />
            </div>
            <div>
              <FieldLabel htmlFor="birthday-participant-count">Expected participants</FieldLabel>
              <Input id="birthday-participant-count" name="participantCount" type="number" min="1" step="1" inputMode="numeric" required />
            </div>
            <div>
              <FieldLabel htmlFor="birthday-organization">Location or group <span className="form-optional">Optional</span></FieldLabel>
              <Input id="birthday-organization" name="organization" maxLength={160} />
            </div>
            <div className="md:col-span-2">
              <FieldLabel htmlFor="birthday-activities">Activities you have in mind <span className="form-optional">Optional</span></FieldLabel>
              <Input id="birthday-activities" name="activityPreferences" maxLength={500} placeholder="Robotics, experiments, building challenges…" />
            </div>
          </>
        ) : (
          <div>
            <FieldLabel htmlFor="inquiry-organization">School or organization <span className="form-optional">Optional</span></FieldLabel>
            <Input id="inquiry-organization" name="organization" autoComplete="organization" maxLength={160} />
          </div>
        )}
        <div className="md:col-span-2">
          <FieldLabel htmlFor={birthday ? "birthday-message" : "inquiry-message"}>{birthday ? "Anything else we should know?" : "How can we help?"}</FieldLabel>
          <Textarea id={birthday ? "birthday-message" : "inquiry-message"} name="message" required minLength={10} maxLength={3000} rows={5} placeholder={birthday ? "Share any details that would help shape the celebration." : "Tell us what you’re looking for."} />
        </div>
      </div>
      <div className="form-consent">
        <Checkbox id={birthday ? "birthday-consent" : "inquiry-consent"} checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} />
        <label htmlFor={birthday ? "birthday-consent" : "inquiry-consent"}>
          I am the parent or guardian and agree to be contacted about this request.
        </label>
      </div>
      {formError ? <p className="form-error" role="alert">{formError}</p> : null}
      <StatusMessage state={state} kind="inquiry" />
      <Button type="submit" size="lg" disabled={state === "sending" || !consent}>
        {state === "sending" ? "Sending…" : birthday ? "Send party inquiry" : "Send inquiry"}
        <ArrowRight aria-hidden="true" />
      </Button>
      <p className="form-note">Your details are used to respond to this request. No payment is collected here.</p>
    </form>
  );
}

export function RegistrationForm() {
  const submitRegistration = useServerFn(createRegistration);
  const [state, setState] = useState<SubmitState>("idle");
  const [formError, setFormError] = useState("");
  const [consent, setConsent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const parsed = registrationSchema.safeParse({
      guardianName: readFormText(formData, "guardianName"),
      guardianEmail: readFormText(formData, "guardianEmail"),
      guardianPhone: readFormText(formData, "guardianPhone"),
      participantName: readFormText(formData, "participantName"),
      participantAge: Number(readFormText(formData, "participantAge")),
      program: readFormText(formData, "program"),
      preferredSession: readFormText(formData, "preferredSession"),
      notes: readFormText(formData, "notes"),
      guardianConsent: consent,
      website: readFormText(formData, "website"),
    });

    if (!parsed.success) {
      setState("error");
      setFormError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }

    setState("sending");
    setFormError("");
    try {
      await submitRegistration({ data: parsed.data });
      setState("success");
      form.reset();
      setConsent(false);
    } catch {
      setState("error");
      setFormError("We couldn’t save that just now. Please try again, or email us.");
    }
  }

  if (state === "success") {
    return <StatusMessage state={state} kind="registration" />;
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="registration-website">Leave this field empty</label>
        <Input id="registration-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-grid">
        <div>
          <FieldLabel htmlFor="guardian-name">Parent or guardian name</FieldLabel>
          <Input id="guardian-name" name="guardianName" autoComplete="name" required maxLength={120} />
        </div>
        <div>
          <FieldLabel htmlFor="guardian-email">Email address</FieldLabel>
          <Input id="guardian-email" name="guardianEmail" type="email" autoComplete="email" required maxLength={254} />
        </div>
        <div>
          <FieldLabel htmlFor="guardian-phone">Phone <span className="form-optional">Optional</span></FieldLabel>
          <Input id="guardian-phone" name="guardianPhone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
        <div>
          <FieldLabel htmlFor="registration-program">Program of interest</FieldLabel>
          <select id="registration-program" name="program" className="form-control" defaultValue="" required>
            <option value="" disabled>Select a program</option>
            {programs.map((program) => <option key={program.slug} value={program.name}>{program.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="participant-name">Child’s first name</FieldLabel>
          <Input id="participant-name" name="participantName" autoComplete="given-name" required maxLength={80} />
        </div>
        <div>
          <FieldLabel htmlFor="participant-age">Child’s age</FieldLabel>
          <Input id="participant-age" name="participantAge" type="number" min="0" step="1" inputMode="numeric" required />
        </div>
        <div className="md:col-span-2">
          <FieldLabel htmlFor="preferred-session">Preferred date or session <span className="form-optional">Optional</span></FieldLabel>
          <Input id="preferred-session" name="preferredSession" maxLength={160} placeholder="Share a preference, or leave this blank." />
        </div>
        <div className="md:col-span-2">
          <FieldLabel htmlFor="registration-notes">Anything else we should know? <span className="form-optional">Optional</span></FieldLabel>
          <Textarea id="registration-notes" name="notes" maxLength={2000} rows={4} placeholder="Share a question or helpful context." />
        </div>
      </div>
      <div className="form-consent">
        <Checkbox id="guardian-consent" checked={consent} onCheckedChange={(checked) => setConsent(checked === true)} />
        <label htmlFor="guardian-consent">I am the parent or guardian and agree to submit these details for this request.</label>
      </div>
      {formError ? <p className="form-error" role="alert">{formError}</p> : null}
      <StatusMessage state={state} kind="registration" />
      <Button type="submit" size="lg" disabled={state === "sending" || !consent}>
        {state === "sending" ? "Sending…" : "Send registration request"}
        <ArrowRight aria-hidden="true" />
      </Button>
      <p className="form-note">This is a request, not a confirmed place. No payment is collected through this form.</p>
    </form>
  );
}