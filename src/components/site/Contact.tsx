import { SiteText, useSiteContent } from "@/lib/site-content";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, ExternalLink, Instagram, Linkedin, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { STUDIO as STATIC_STUDIO } from "@/lib/site";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { PROPERTY_TYPES } from "@/lib/estimator";

import { btn, EASE, Reveal, SectionHeading, WhatsAppIcon } from "./ui";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/, "Enter a valid 10-digit Indian mobile number"),
  property: z.string().min(1, "Choose a property type"),
  location: z.string().trim().min(2, "Where is the property?").max(80),
  brief: z.string().trim().max(800).optional(),
});
type Form = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Form, string>>;

const empty: Form = { name: "", phone: "", property: "", location: "", brief: "" };

export function Contact() {
  const content = useSiteContent();
  const { STUDIO, whatsappLink, text: c } = content;
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Form | null>(null);

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Form;
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setSent(parsed.data);
    toast.success(`Thank you, ${parsed.data.name.split(" ")[0]}.`, {
      description: "Send your details on WhatsApp and our team will reply within one working day.",
    });
  };

  const waMessage = sent
    ? [
        "Hello SN Design Studio, I'd like a free consultation.",
        "",
        `• Name: ${sent.name}`,
        `• Phone: ${sent.phone}`,
        `• Property: ${sent.property}`,
        `• Location: ${sent.location}`,
        ...(sent.brief ? [`• Brief: ${sent.brief}`] : []),
      ].join("\n")
    : "";

  return (
    <section id="contact" className="bg-alabaster py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          eyebrow={c("Contact.1")}
          title={
            <>
              <SiteText id="Contact.2" />
              <em className="text-copper-deep">
                <SiteText id="Contact.3" />
              </em>
              <SiteText id="Contact.4" />
            </>
          }
          intro={c("Contact.5")}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="rounded-[0.5rem] border border-hairline bg-cream p-6 shadow-soft md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex min-h-[420px] flex-col justify-center"
                >
                  <p className="eyebrow text-copper-deep">
                    <SiteText id="Contact.6" />
                  </p>
                  <h3 className="display-md mt-4 text-espresso">
                    <SiteText id="Contact.7" />
                    {sent.name.split(" ")[0]}
                    <SiteText id="Contact.8" />
                  </h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-slate">
                    <SiteText id="Contact.9" />
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappLink(waMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className={btn({ size: "lg" })}
                    >
                      <WhatsAppIcon />
                      <SiteText id="Contact.10" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(null);
                        setForm(empty);
                      }}
                      className={btn({ variant: "outline", size: "lg" })}
                    >
                      <SiteText id="Contact.11" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-6 sm:grid-cols-2"
                >
                  <Field label={c("Contact.12")} error={errors.name}>
                    <input
                      value={form.name}
                      onChange={set("name")}
                      autoComplete="name"
                      className={inputCls(!!errors.name)}
                    />
                  </Field>
                  <Field label={c("Contact.13")} error={errors.phone}>
                    <input
                      value={form.phone}
                      onChange={set("phone")}
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={c("Contact.14")}
                      className={inputCls(!!errors.phone)}
                    />
                  </Field>
                  <Field label={c("Contact.15")} error={errors.property}>
                    <select
                      value={form.property}
                      onChange={set("property")}
                      className={inputCls(!!errors.property)}
                    >
                      <option value="">
                        <SiteText id="Contact.16" />
                      </option>
                      {PROPERTY_TYPES.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label={c("Contact.17")} error={errors.location}>
                    <input
                      value={form.location}
                      onChange={set("location")}
                      placeholder={c("Contact.18")}
                      className={inputCls(!!errors.location)}
                    />
                  </Field>
                  <Field label={c("Contact.19")} error={errors.brief} className="sm:col-span-2">
                    <textarea
                      value={form.brief}
                      onChange={set("brief")}
                      rows={4}
                      placeholder={c("Contact.20")}
                      className={cn(inputCls(!!errors.brief), "h-auto resize-none py-3")}
                    />
                  </Field>
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[0.75rem] text-slate">
                      <SiteText id="Contact.21" />
                    </p>
                    <button type="submit" className={btn({ size: "lg" })}>
                      <SiteText id="Contact.22" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-col overflow-hidden rounded-[0.5rem] bg-espresso text-on-dark"
          >
            <div className="grid gap-7 p-6 md:p-10">
              <div>
                <p className="font-display text-[1.6rem] leading-tight">
                  <SiteText id="Contact.23" />
                </p>
                <p className="eyebrow mt-1 text-[0.56rem] text-on-dark-muted">
                  <SiteText id="Contact.24" />
                  {STUDIO.googleName}
                </p>
              </div>
              <InfoRow icon={<MapPin className="h-4 w-4" strokeWidth={1.4} />}>
                {STUDIO.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </InfoRow>
              <InfoRow icon={<Phone className="h-4 w-4" strokeWidth={1.4} />}>
                <a
                  href={STUDIO.phoneHref}
                  className="text-lg transition-colors hover:text-copper-light"
                >
                  {STUDIO.phoneDisplay}
                </a>
              </InfoRow>
              <InfoRow icon={<Mail className="h-4 w-4" strokeWidth={1.4} />}>
                <a
                  href={STATIC_STUDIO.emailHref}
                  className="break-all transition-colors hover:text-copper-light"
                >
                  {STATIC_STUDIO.email}
                </a>
              </InfoRow>
              <InfoRow icon={<Clock className="h-4 w-4" strokeWidth={1.4} />}>
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[0.85rem]">
                  {STUDIO.hours.map((h) => (
                    <div key={h.day} className="contents">
                      <dt className="text-on-dark-muted">{h.day}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </InfoRow>

              {/* Quick Action Buttons: Call now, Directions, Instagram, WhatsApp */}
              <div className="flex flex-wrap gap-2.5">
                <a href={STUDIO.phoneHref} className={btn({ variant: "light", size: "sm" })}>
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
                  Call now
                </a>
                <a
                  href={STUDIO.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={btn({ variant: "outlineLight", size: "sm" })}
                >
                  <Navigation className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <SiteText id="Contact.25" />
                </a>
                <a
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={btn({ variant: "outlineLight", size: "sm" })}
                >
                  <Instagram className="h-3.5 w-3.5" strokeWidth={1.6} />
                  Instagram
                </a>
                <a
                  href={STUDIO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SN Interior Studio on LinkedIn"
                  className={btn({ variant: "outlineLight", size: "sm" })}
                >
                  <Linkedin className="h-3.5 w-3.5" strokeWidth={1.6} />
                  LinkedIn
                </a>
                <a
                  href={whatsappLink(
                    "Hello SN Design Studio, I'd like to discuss my home interiors.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className={btn({ variant: "copper", size: "sm" })}
                >
                  <WhatsAppIcon />
                  <SiteText id="Contact.26" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[280px] flex-1">
              <iframe
                title={c("Contact.27")}
                src={STUDIO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0 grayscale-[35%] sepia-[15%]"
              />
              <a
                href={STUDIO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-hairline bg-cream/95 px-3.5 py-2 text-[0.72rem] font-semibold text-espresso shadow-soft backdrop-blur-sm transition-colors hover:bg-copper hover:text-cream"
              >
                Open in Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputCls = (err: boolean) =>
  cn(
    "h-12 w-full rounded-none border-0 border-b bg-transparent px-0 text-[0.95rem] text-espresso outline-none transition-colors placeholder:text-slate/50 focus:border-copper",
    err ? "border-destructive" : "border-espresso/20",
  );

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="eyebrow text-[0.58rem] text-slate">{label}</span>
      <span className="mt-1 block">{children}</span>
      {error ? <span className="mt-1.5 block text-[0.75rem] text-destructive">{error}</span> : null}
    </label>
  );
}

function InfoRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline-light text-copper-light">
        {icon}
      </span>
      <div className="text-[0.95rem] leading-relaxed">{children}</div>
    </div>
  );
}
