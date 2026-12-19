import { Metadata } from 'next'
import { Bell, Mail, CheckCircle } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { TelegramButton } from '@/components/telegram-button'
import { EmailSignup } from '@/components/email-signup'

export const metadata: Metadata = {
  title: 'Free Email Alerts - Never Miss an Opportunity',
  description: 'Get daily email alerts for tenders, jobs, grants and scholarships across East Africa. Free and instant delivery.',
}

const benefits = [
  'Daily digest of new opportunities',
  'Filter by country and category',
  'Never miss a deadline',
  'Unsubscribe anytime',
  'No spam, ever',
  '100% free',
]

export default function AlertsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-green/20">
            <Bell className="h-10 w-10 text-accent-green" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Get Free Daily Alerts
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Receive the latest tenders, jobs, grants and scholarships directly in your inbox every morning. Never miss an opportunity again.
          </p>
        </div>
      </section>

      {/* Signup Form */}
      <section className="relative -mt-8 pb-16">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-card bg-white p-8 shadow-card-hover">
            <div className="mb-6 flex items-center gap-3">
              <Mail className="h-6 w-6 text-accent-green" />
              <h2 className="font-display text-xl font-semibold text-navy">
                Subscribe to Alerts
              </h2>
            </div>
            <EmailSignup />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-navy">
            Why Subscribe?
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 rounded-card bg-white p-4 shadow-card"
              >
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-accent-green" />
                <span className="text-navy">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Alternative */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-navy">
            Prefer Telegram?
          </h2>
          <p className="mt-3 text-muted-text">
            Join our Telegram bot for instant notifications
          </p>
          <a
            href="https://t.me/OpportunityRadarAfricaBot"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-card bg-[#229ED9] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#229ED9]/90"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
            Join Telegram
          </a>
        </div>
      </section>

      <Footer />
      <TelegramButton />
    </div>
  )
}
