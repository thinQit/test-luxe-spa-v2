"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items?: FAQItem[];
}

export default function FAQAccordion({
  items = [
    { question: "What is your cancellation policy?", answer: "We kindly request 24-hour notice for changes or cancellations." },
    { question: "Do memberships roll over?", answer: "Unused monthly treatments roll over for up to 30 days." },
    { question: "Can I book for a group?", answer: "Yes, private spa events are available by advance reservation." },
  ],
}: Partial<FAQAccordionProps>) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, idx) => (
        <AccordionItem key={item.question} value={"item-" + idx}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
