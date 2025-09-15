import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Clock, Zap, Eye, RefreshCw, Globe } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Complete Privacy",
    description: "No registration required. Your real email stays protected from spam and data breaches.",
  },
  {
    icon: Clock,
    title: "Auto-Expiry",
    description: "Emails automatically expire after 10 minutes, ensuring your temporary address doesn't linger.",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description: "Get a working email address in seconds. No waiting, no verification needed.",
  },
  {
    icon: Eye,
    title: "Anonymous Usage",
    description: "Use our service without providing any personal information. Stay completely anonymous.",
  },
  {
    icon: RefreshCw,
    title: "Unlimited Emails",
    description: "Generate as many temporary email addresses as you need. No limits, no restrictions.",
  },
  {
    icon: Globe,
    title: "Multiple Domains",
    description: "Choose from various domain names to make your temporary email look more authentic.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-balance mb-4">Why Choose Our Temporary Email Service?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Protect your privacy and avoid spam with our secure, anonymous temporary email solution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-primary/20 transition-colors">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
