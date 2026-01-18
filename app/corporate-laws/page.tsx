export default function CorporateLawsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
            Corporate & Commercial Law
          </h1>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                D'Legal Blanket has wide experience in company law and corporate
                compliance. We work closely with business owners and corporate
                management to provide strategic legal guidance that reduces risk
                and supports long-term growth.
              </p>

              <p className="text-lg text-foreground/80 leading-relaxed">
                Our firm regularly advises on complex corporate matters, from
                formation and structuring to governance and compliance
                frameworks.
              </p>
            </div>

            <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                Our Services
              </h2>

              <ul className="space-y-4">
                {[
                  "Shareholder & Stakeholder Agreements",
                  "Employee-Related Legal Matters",
                  "Corporate Structuring & Governance",
                  "Commercial Agreement Drafting",
                  "Policy & Compliance Frameworks",
                  "Internal Policy Formulation",
                  "Founders' & Investment Agreements",
                  "Board Meeting & AGM/EGM Documentation",
                  "Retail Store Audits",
                  "Liaising Services",
                ].map((service) => (
                  <li key={service} className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground/80">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
            <h2 className="text-2xl font-bold mb-6 text-foreground">
              Our Approach
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Business-Oriented Solutions
                </h3>
                <p className="text-foreground/80">
                  We combine legal precision with practical business
                  understanding to provide solutions that work.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Risk Mitigation
                </h3>
                <p className="text-foreground/80">
                  We identify potential legal risks and implement strategies to
                  protect your business interests.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Proactive Counsel
                </h3>
                <p className="text-foreground/80">
                  We provide forward-thinking legal advice to support your
                  business growth and expansion.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Compliance Excellence
                </h3>
                <p className="text-foreground/80">
                  We ensure your business meets all regulatory requirements and
                  industry standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
