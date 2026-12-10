import { ClientOnly, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { industries } from "@/lib/site-content";
import {
  intake,
  sectorKey,
  type IntakeDivision,
  type IntakeSearch,
} from "@/lib/inquiry-preparation";
import { PageHero } from "./SiteChrome";

type Field = {
  name: string;
  label: string;
  required?: boolean;
  options?: readonly string[];
  multiline?: boolean;
  type?: "email" | "text";
  autoComplete?: string;
};

const businessFields: Field[] = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "company", label: "Company name", required: true, autoComplete: "organization" },
  { name: "email", label: "Business email", required: true, type: "email", autoComplete: "email" },
];
const sectorField: Field = {
  name: "sector",
  label: "Product category",
  options: [...industries, "Other", "Not sure yet"],
};
const buyerSourcingFields: Field[] = [
  {
    name: "sourcingContext",
    label: "What are you sourcing?",
    required: true,
    options: [
      "A product from Egypt",
      "An Egyptian alternative to an existing source",
      "Still exploring",
    ],
  },
  { name: "product", label: "Product and requirements", required: true, multiline: true },
  { name: "quantity", label: "Estimated quantity and unit" },
  { name: "destination", label: "Delivery country" },
  { name: "timeline", label: "Target timing" },
];
const buyerSupplierFields: Field[] = [
  {
    name: "supplierBrief",
    label: "Supplier or product scope",
    required: true,
    multiline: true,
  },
  {
    name: "support",
    label: "Checks, reporting or support you need",
    required: true,
    multiline: true,
  },
  { name: "timeline", label: "Target timing" },
];
const manufacturerFields: Field[] = [
  {
    name: "eligibility",
    label: "Do you represent a company that manufactures this product in Egypt?",
    required: true,
    options: ["Yes", "No"],
  },
  { name: "location", label: "Production site city or governorate in Egypt", required: true },
  sectorField,
  {
    name: "product",
    label: "Product and manufacturing capabilities",
    required: true,
    multiline: true,
  },
  {
    name: "readiness",
    label: "Export experience",
    options: ["Preparing for first export", "Already exporting", "Still assessing readiness"],
  },
  { name: "targets", label: "Target markets, if known" },
  { name: "objective", label: "What would you like to achieve?", multiline: true },
];

const inputClass =
  "mt-2 w-full border border-input bg-card px-4 py-3 text-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function fieldError(field: Field, value: string, control: Element | RadioNodeList | null) {
  const input = value.trim();
  if (!input && field.required) return "This field is required.";
  if (
    field.type === "email" &&
    input &&
    control instanceof HTMLInputElement &&
    (control.validity.typeMismatch || !/^[^@]+@[^@]+\.[^@]+$/.test(input))
  ) {
    return "Please enter a valid business email.";
  }
  if (field.name === "eligibility" && input !== "Yes") {
    return "This service is for companies that manufacture the product in Egypt.";
  }
  return undefined;
}

export function InquiryPreparation({
  division,
  search,
}: {
  division: IntakeDivision;
  search: IntakeSearch;
}) {
  const setup = intake[division];
  const isBuyer = division === "buyer";
  const [intent, setIntent] = useState(search.intent ?? setup.defaultIntent);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const draftField = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (draft) draftField.current?.focus();
  }, [draft]);
  const intentOptions = Object.entries(setup.intents);
  const fields = [
    ...businessFields,
    ...(isBuyer
      ? [
          {
            name: "country",
            label: "Company country",
            required: true,
            autoComplete: "country-name",
          },
          sectorField,
          ...(intent === "sourcing" ? buyerSourcingFields : buyerSupplierFields),
        ]
      : manufacturerFields),
  ];
  const emailHref = `mailto:${setup.email}`;

  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const issues: Record<string, string> = {};
    for (const field of fields) {
      const error = fieldError(
        field,
        value(field.name),
        e.currentTarget.elements.namedItem(field.name),
      );
      if (error) issues[field.name] = error;
    }
    setCopyStatus("");
    setErrors(issues);
    const firstError = Object.keys(issues)[0];
    if (firstError) {
      setDraft("");
      const first = e.currentTarget.elements.namedItem(firstError);
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    const intentLabel = intentOptions.find(([id]) => id === intent)?.[1] ?? setup.title;
    setDraft(
      [
        `Inquiry: ${intentLabel}`,
        ...fields
          .filter((field) => value(field.name))
          .map((field) => `${field.label}: ${value(field.name)}`),
      ].join("\n"),
    );
  }

  function updateDraft(event: FormEvent<HTMLFormElement>) {
    setDraft("");
    setCopyStatus("");
    const control = event.target;
    if (
      !(
        control instanceof HTMLInputElement ||
        control instanceof HTMLTextAreaElement ||
        control instanceof HTMLSelectElement
      ) ||
      !errors[control.name]
    )
      return;

    const field = fields.find(({ name }) => name === control.name);
    if (field && !fieldError(field, control.value, control)) {
      setErrors(({ [control.name]: _resolved, ...remaining }) => remaining);
    }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Draft copied.");
    } catch {
      draftField.current?.focus();
      draftField.current?.select();
      setCopyStatus("Draft selected. Use your device’s copy command.");
    }
  }

  return (
    <>
      <PageHero eyebrow={setup.division} title={setup.title} intro={setup.description} />
      <section className="container-x grid gap-10 py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <div className="border-l-2 border-primary bg-card p-5 text-sm text-navy">
            <h2 className="text-lg font-semibold">Prepare your inquiry</h2>
            <p className="mt-2">
              Prepare your draft, then open it in your email app or copy it into WhatsApp. Add
              specifications or a product profile before sending.
            </p>
          </div>
          <ClientOnly
            fallback={
              <p className="mt-4 text-sm text-muted-foreground">
                Use the direct email or WhatsApp links to send your inquiry.
              </p>
            }
          >
            <form noValidate onSubmit={prepare} onChange={updateDraft} className="mt-8 space-y-6">
              {Object.keys(errors).length > 0 && (
                <p role="alert" className="text-sm font-semibold text-destructive">
                  Please check the highlighted fields.
                </p>
              )}
              <label className="block font-semibold text-navy">
                What would you like help with?
                <select
                  className={inputClass}
                  name="intent"
                  value={intent}
                  onChange={(event) => {
                    setIntent(event.target.value);
                    setErrors({});
                  }}
                >
                  {intentOptions.map(([id, label]) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid gap-5 md:grid-cols-2">
                {fields.map((field) => {
                  const props = {
                    id: field.name,
                    name: field.name,
                    required: field.required,
                    className: inputClass,
                    "aria-invalid": Boolean(errors[field.name]),
                    "aria-describedby": errors[field.name] ? `${field.name}-error` : undefined,
                  };
                  const selected =
                    field.name === "sector"
                      ? industries.find((name) => sectorKey(name) === search.sector)
                      : undefined;
                  return (
                    <div key={field.name} className={field.multiline ? "md:col-span-2" : undefined}>
                      <label htmlFor={field.name} className="text-sm font-semibold text-navy">
                        {field.label}
                        {!field.required && (
                          <span className="font-normal text-muted-foreground"> (optional)</span>
                        )}
                      </label>
                      {field.options ? (
                        <select {...props} defaultValue={selected ?? ""}>
                          <option value="">Select an option</option>
                          {field.options.map((option) => (
                            <option key={option}>{option}</option>
                          ))}
                        </select>
                      ) : field.multiline ? (
                        <textarea {...props} rows={4} maxLength={3000} />
                      ) : (
                        <input
                          {...props}
                          type={field.type ?? "text"}
                          maxLength={255}
                          autoComplete={field.autoComplete}
                        />
                      )}
                      {errors[field.name] && (
                        <p id={`${field.name}-error`} className="mt-1 text-sm text-destructive">
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
              <button
                type="submit"
                className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy"
              >
                Prepare inquiry draft
              </button>
            </form>
          </ClientOnly>
          <p role="status" className={draft ? "mt-6 text-sm text-navy" : "sr-only"}>
            {draft && "Your draft is ready. Copy it into your chosen app to send it."}
          </p>
          {draft && (
            <div className="mt-3 border border-input bg-card p-5">
              <label htmlFor="inquiry-draft" className="text-sm font-semibold text-navy">
                Inquiry draft
              </label>
              <textarea
                ref={draftField}
                readOnly
                value={draft}
                rows={8}
                id="inquiry-draft"
                className={inputClass}
              />
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href={`${emailHref}?subject=${encodeURIComponent(setup.title)}&body=${encodeURIComponent(draft.replace(/\r?\n/g, "\r\n"))}`}
                  className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy"
                >
                  Open draft in email
                </a>
                <button
                  type="button"
                  onClick={copyDraft}
                  className="py-2 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  Copy draft
                </button>
              </div>
              <p aria-live="polite" className="mt-2 text-sm text-muted-foreground">
                {copyStatus}
              </p>
            </div>
          )}
        </div>
        <aside className="space-y-4 border-t-2 border-primary pt-5">
          <h2 className="font-display text-2xl text-navy">Send your inquiry</h2>
          <p className="text-sm text-muted-foreground">
            You can also contact the team directly without using the checklist.
          </p>
          <div>
            <a href={emailHref} className="font-semibold text-primary underline underline-offset-4">
              {setup.emailLabel}
            </a>
            <p className="mt-1 break-words text-sm text-muted-foreground">{setup.email}</p>
          </div>
          <a
            href={setup.whatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-semibold text-primary underline underline-offset-4"
          >
            Chat on WhatsApp <span className="sr-only">(opens in a new tab)</span>
          </a>
          <Link
            to="/privacy"
            className="block text-sm text-muted-foreground underline underline-offset-4"
          >
            Privacy Policy
          </Link>
        </aside>
      </section>
    </>
  );
}
