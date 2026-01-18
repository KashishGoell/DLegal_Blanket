import Hero from "@/components/hero"
import Offices from "@/components/offices"
import QueryCTA from "@/components/query-cta"
import CompanyBio from "@/components/company-bio"
import TeamAdvocates from "@/components/team-advocates"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <CompanyBio />
      <TeamAdvocates />
      <Offices />
      <QueryCTA />
    </main>
  )
}
