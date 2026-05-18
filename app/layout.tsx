import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Stripe Payment Failure Analyzer",
  description: "Analyze why Stripe payments are failing. Identify patterns, fix revenue leaks, and optimize your checkout."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="07582ff2-d57b-4072-9568-19c75c5c08a7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
