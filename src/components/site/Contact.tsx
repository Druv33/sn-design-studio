import { AnimatePresence, motion } from "framer-motion";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { PROPERTY_TYPES } from "@/lib/estimator";
import { STUDIO, whatsappLink } from "@/lib/site";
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
          eyebrow="Book a Free Consultation"
          title={
            <>
              Let’s begin with <em className="text-copper-deep">your</em> home.
            </>
          }
          intro="Share a few details — we’ll call to understand your plans, then meet you at the studio or on site. No obligation."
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
                  <p className="eyebrow text-copper-deep">Details received</p>
                  <h3 className="display-md mt-4 text-espresso">
                    Thank you, {sent.name.split(" ")[0]}. One last tap.
                  </h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-slate">
                    Send these details to our studio on WhatsApp for the fastest reply — usually the same working day.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href={whatsappLink(waMessage)} target="_blank" rel="noreferrer" className={btn({ size: "lg" })}>
                      <WhatsAppIcon /> Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(null);
                        setForm(empty);
                      }}
                      className={btn({ variant: "outline", size: "lg" })}
                    >
                      Edit details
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
                  <Field label="Full name" error={errors.name}>
                    <input value={form.name} onChange={set("name")} autoComplete="name" className={inputCls(!!errors.name)} />
                  </Field>
                  <Field label="Phone / WhatsApp" error={errors.phone}>
                    <input
                      value={form.phone}
                      onChange={set("phone")}
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="98XXX XXXXX"
                      className={inputCls(!!errors.phone)}
                    />
                  </Field>
                  <Field label="Property type" error={errors.property}>
                    <select value={form.property} onChange={set("property")} className={inputCls(!!errors.property)}>
                      <option value="">Select…</option>
                      {PROPERTY_TYPES.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Location in Ahmedabad" error={errors.location}>
                    <input
                      value={form.location}
                      onChange={set("location")}
                      placeholder="e.g. Bopal, Thaltej, Gandhinagar"
                      className={inputCls(!!errors.location)}
                    />
                  </Field>
                  <Field label="Project brief (optional)" error={errors.brief} className="sm:col-span-2">
                    <textarea
                      value={form.brief}
                      onChange={set("brief")}
                      rows={4}
                      placeholder="Possession date, rooms, style you love…"
                      className={cn(inputCls(!!errors.brief), "h-auto resize-none py-3")}
                    />
                  </Field>
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[0.75rem] text-slate">We never share your number. Free, no-obligation call.</p>
                    <button type="submit" className={btn({ size: "lg" })}>
                      Request Consultation
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col overflow-hidden rounded-[0.5rem] bg-espresso text-on-dark">
            <div className="grid gap-7 p-6 md:p-10">
              <div>
                <p className="font-display text-[1.6rem] leading-tight">SN Design Studio</p>
                <p className="eyebrow mt-1 text-[0.56rem] text-on-dark-muted">On Google as {STUDIO.googleName}</p>
              </div>
              <InfoRow icon={<MapPin className="h-4 w-4" strokeWidth={1.4} />}>
                {STUDIO.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </InfoRow>
              <InfoRow icon={<Phone className="h-4 w-4" strokeWidth={1.4} />}>
                <a href={STUDIO.phoneHref} className="text-lg transition-colors hover:text-copper-light">
                  {STUDIO.phoneDisplay}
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
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={STUDIO.directionsUrl} target="_blank" rel="noreferrer" className={btn({ variant: "light" })}>
                  <Navigation className="h-4 w-4" strokeWidth={1.5} /> Get Directions
                </a>
                <a
                  href={whatsappLink("Hello SN Design Studio, I'd like to discuss my home interiors.")}
                  target="_blank"
                  rel="noreferrer"
                  className={btn({ variant: "outlineLight" })}
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
              </div>
            </div>
            <iframe
              title="Map — SN Interior Studio, Isquare Corporate Park, Science City Road, Ahmedabad"
              src={STUDIO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[280px] w-full flex-1 border-0 grayscale-[35%] sepia-[15%]"
            />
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
