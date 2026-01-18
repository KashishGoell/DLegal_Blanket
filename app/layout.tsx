import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

import Header from "@/components/header"
import Footer from "@/components/footer"
import DisclaimerModel from "@/components/disclaimer-model"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "D’Legal Blanket – Corporate & Legal Advisors LLP",
  description:
    "D’Legal Blanket – Corporate & Legal Advisors LLP providing litigation, corporate law, and legal advisory services in New Delhi and Noida.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {/* Bar Council Disclaimer Gate */}
        <DisclaimerModel />

        {/* Website UI */}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
