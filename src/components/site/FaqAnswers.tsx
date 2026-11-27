import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/site-content";

export function FaqAnswers({ audience }: { audience?: (typeof faqs)[number]["audience"] } = {}) {
  const answers = audience ? faqs.filter((faq) => faq.audience === audience) : faqs;
  return (
    <Accordion type="single" collapsible className="min-w-0 border-t border-border">
      {answers.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id} className="border-border">
          <AccordionTrigger className="gap-4 py-6 text-base font-semibold text-navy hover:text-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:[&>svg]:transition-none">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
