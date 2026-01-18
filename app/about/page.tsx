import AreasOfPractice from "@/components/areas-of-practice"

export default function AboutPage() {
  const otherMembers = [
    { name: "Naman Goel", title: "Advocate" },
    { name: "CA Geeta Narang", title: "Chartered Accountant" },
    { name: "Prashant Kumar", title: "Associate Company Secretary" },
    { name: "Vijay Kumar", title: "Audit Consultant" },
    { name: "Hemendra Kumar", title: "Audit Consultant" },
  ]

  return (
    <main className="min-h-screen bg-background">
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
            About D'Legal Blanket
          </h1>

          {/* Intro */}
          <div className="space-y-8 text-foreground/80 leading-relaxed mb-12">
            <p className="text-lg">
              Founded in 2017, our law firm has steadily grown into a trusted and
              client-focused legal practice known for integrity, commitment, and
              results.
            </p>

            <p className="text-lg">
              We assist individuals, families, entrepreneurs, and corporate
              entities in navigating complex legal challenges with clarity and
              confidence.
            </p>
          </div>

          {/* Philosophy & Commitment */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                Our Philosophy
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                Legal service is about partnership, foresight, and trust. We
                tailor strategies to client objectives with precision and care.
              </p>
            </div>

            <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                Our Commitment
              </h2>
              <ul className="space-y-3 text-foreground/80">
                {[
                  "Transparent and ethical legal advice",
                  "Strong courtroom representation",
                  "Confidentiality and professionalism",
                  "Timely and strategic guidance",
                  "Client-first service delivery",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Team */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-10 text-foreground">
              Our Team
            </h2>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              {/* Deepak */}
              <div className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 rounded-lg border-2 border-accent/30 overflow-hidden">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Deepak%20PIC-iGR44xGo0wKqxHzb9MGl8XMYfhtmIr.jpeg"
                    alt="Deepak Agrawal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Deepak Agrawal
                </h3>
                <p className="text-accent font-semibold mb-2">
                  Founder & Advocate
                </p>
                <p className="text-foreground/70 text-sm">
                  B.Com, LLB, LLM
                </p>
              </div>

              {/* Pradeep */}
              <div className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 rounded-lg border-2 border-accent/30 overflow-hidden">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pradeep%20Nirvan-leqaDc73wCqiO0UcqwMhEUPIAifw8X.jpg"
                    alt="Pradeep Nirvan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Pradeep Nirvan
                </h3>
                <p className="text-accent font-semibold mb-2">
                  Senior Partner
                </p>
                <p className="text-foreground/70 text-sm">
                  M.A., LLB
                </p>
              </div>
            </div>

            {/* Other Members */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-foreground">
                Other Team Members
              </h3>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherMembers.map((member) => (
                  <div
                    key={member.name}
                    className="bg-card border border-border rounded-xl p-6
                               hover:shadow-lg transition-shadow"
                  >
                    <h4 className="text-lg font-semibold text-primary mb-1">
                      {member.name}
                    </h4>
                    <p className="text-accent font-medium">
                      {member.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Component */}
      <AreasOfPractice />
    </main>
  )
}
