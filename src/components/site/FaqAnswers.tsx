import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site-content";

export function FaqAnswers({ audience }: { audience?: (typeof faqs)[number]["audience"] } = {}) {
  const group = useId();
  const answers = audience ? faqs.filter((faq) => faq.audience === audience) : faqs;
  return (
    <div className="min-w-0 divide-y divide-border border border-border bg-card">
      {answers.map((faq) => (
        <details key={faq.id} name={group} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-4 py-4 text-base sm:px-5 font-semibold text-navy hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
            {faq.question}
            <ChevronDown
              className="mt-1 size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[70ch] px-4 pb-5 text-base sm:px-5 leading-relaxed text-muted-foreground">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
