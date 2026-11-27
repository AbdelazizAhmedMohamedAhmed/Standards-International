import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site-content";

export function FaqAnswers({ audience }: { audience?: (typeof faqs)[number]["audience"] } = {}) {
  const group = useId();
  const answers = audience ? faqs.filter((faq) => faq.audience === audience) : faqs;
  return (
    <div className="min-w-0 border-t border-border">
      {answers.map((faq) => (
        <details key={faq.id} name={group} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-6 text-base font-semibold text-navy hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
            {faq.question}
            <ChevronDown
              className="mt-1 size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
