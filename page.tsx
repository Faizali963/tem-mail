import { Header } from "@/components/header"
import { EmailGenerator } from "@/components/email-generator"
import { HowItWorks } from "@/components/how-it-works"
import { FeaturesSection } from "@/components/features-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">Disposable Temporary Email</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12 text-pretty">
              Protect your privacy with temporary email addresses. Perfect for sign-ups, downloads, and avoiding spam.
              No registration required - get started instantly.
            </p>

            <EmailGenerator />
          </div>
        </section>

        <HowItWorks />
        <FeaturesSection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  )
}
