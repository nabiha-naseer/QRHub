import SectionBadge from "@/components/shared/SectionBadge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is QRHub free to use?",
    answer:
      "Yes. You can create up to 5 QR codes for free. Upgrade anytime for unlimited QR codes and premium features.",
  },
  {
    question: "Can I edit a QR code after creating it?",
    answer:
      "Static QR codes cannot be edited. Dynamic QR codes will allow you to change the destination without generating a new QR code.",
  },
  {
    question: "What QR code types are supported?",
    answer:
      "Website, WiFi, Email, Phone, SMS, WhatsApp, Business Card, PDF, Images, Events and more.",
  },
  {
    question: "Can I download my QR codes?",
    answer:
      "Yes. You can download them in high-quality PNG and SVG formats.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-muted/30 py-24">
      <div className="container mx-auto max-w-4xl px-6">

        <div className="mb-16 text-center">

          <SectionBadge>
            FAQ
          </SectionBadge>

          <h2 className="mt-6 text-4xl font-bold">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about QRHub.
          </p>

        </div>

        <Accordion type="single" collapsible className="w-full">

          {faqs.map((faq) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
            >
              <AccordionTrigger>
                {faq.question}
              </AccordionTrigger>

              <AccordionContent>
                {faq.answer}
              </AccordionContent>

            </AccordionItem>
          ))}

        </Accordion>

      </div>
    </section>
  );
}