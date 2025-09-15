import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long do temporary emails last?",
    answer:
      "Temporary email addresses expire after 10 minutes by default. All messages and the email address itself are permanently deleted after this time.",
  },
  {
    question: "Is it really anonymous?",
    answer:
      "Yes, we don't require any registration or personal information. We don't track or store any data that could identify you personally.",
  },
  {
    question: "Can I extend the expiration time?",
    answer:
      "Currently, all temporary emails expire after 10 minutes. This ensures maximum privacy and prevents the accumulation of old data.",
  },
  {
    question: "Are there any limits on usage?",
    answer:
      "No, you can generate unlimited temporary email addresses. There are no daily limits or restrictions on usage.",
  },
  {
    question: "What happens to my messages after expiration?",
    answer:
      "All messages are permanently deleted when the email expires. We don't keep any backups or copies of expired emails.",
  },
  {
    question: "Can I use this for important accounts?",
    answer:
      "We recommend using temporary emails only for non-critical sign-ups, downloads, or testing. For important accounts, use your permanent email address.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-balance mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Everything you need to know about our temporary email service.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border/50 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-pretty">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
