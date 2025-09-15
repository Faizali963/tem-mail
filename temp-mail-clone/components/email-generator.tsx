"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, RefreshCw, Mail, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function EmailGenerator() {
  const [email, setEmail] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes in seconds
  const { toast } = useToast()

  const generateEmail = async () => {
    setIsGenerating(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const randomString = Math.random().toString(36).substring(2, 15)
    const domains = ["tempmail.org", "10minutemail.com", "guerrillamail.com"]
    const randomDomain = domains[Math.floor(Math.random() * domains.length)]

    setEmail(`${randomString}@${randomDomain}`)
    setTimeLeft(600)
    setIsGenerating(false)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email)
    toast({
      title: "Copied!",
      description: "Email address copied to clipboard",
    })
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-balance">Generate Temporary Email</CardTitle>
          <CardDescription>
            Get a disposable email address that expires automatically. Perfect for sign-ups and protecting your privacy.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!email ? (
            <Button
              onClick={generateEmail}
              disabled={isGenerating}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Mail className="mr-2 h-4 w-4" />
                  Generate Email Address
                </>
              )}
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Input value={email} readOnly className="font-mono text-sm" />
                <Button onClick={copyToClipboard} size="sm" variant="outline">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>Expires in: {formatTime(timeLeft)}</span>
                </div>
                <Button onClick={generateEmail} size="sm" variant="ghost">
                  <RefreshCw className="h-4 w-4 mr-1" />
                  New Email
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {email && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Inbox</CardTitle>
            <CardDescription>Messages sent to {email} will appear here</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No messages yet</p>
              <p className="text-sm">Messages will appear automatically when received</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
