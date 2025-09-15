import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  {
    step: "1",
    title: "Generate Email",
    description: "Click the generate button to create a temporary email address instantly.",
  },
  {
    step: "2",
    title: "Use Anywhere",
    description: "Copy the email and use it for sign-ups, downloads, or any service requiring an email.",
  },
  {
    step: "3",
    title: "Receive Messages",
    description: "All messages sent to your temporary email will appear in the inbox automatically.",
  },
  {
    step: "4",
    title: "Auto-Delete",
    description: "After 10 minutes, the email address expires and all messages are permanently deleted.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-balance mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Getting a temporary email address is simple and takes just seconds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card key={index} className="text-center border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <CardTitle className="text-lg">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">{step.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
