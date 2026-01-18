export default function LitigationPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
            Litigation Services
          </h1>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                D'Legal Blanket has a strong track record in criminal proceedings
                and litigation matters. We represent clients before various
                courts and forums with meticulous preparation and strategic
                representation.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Our firm ensures strong, well-prepared representation that
                protects the interests and reputation of our clients while
                ensuring due process and fair trial rights.
              </p>
            </div>

            <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                Our Expertise
              </h2>

              <ul className="space-y-4">
                {[
                  "Criminal Defense & Prosecution",
                  "Civil Litigation",
                  "Appellate Representation",
                  "Dispute Resolution",
                  "Arbitration & Mediation",
                  "Court Representation",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
            <h2 className="text-2xl font-bold mb-6 text-foreground">
              Why Choose Us for Litigation?
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Experienced Advocates
                </h3>
                <p className="text-foreground/80">
                  Our team brings years of courtroom experience and deep
                  knowledge of procedural law.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Strategic Approach
                </h3>
                <p className="text-foreground/80">
                  We develop comprehensive litigation strategies tailored to
                  your specific case.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Client-Focused
                </h3>
                <p className="text-foreground/80">
                  We keep you informed at every stage and prioritize your
                  interests.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Proven Track Record
                </h3>
                <p className="text-foreground/80">
                  We have successfully represented clients in complex litigation
                  matters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
