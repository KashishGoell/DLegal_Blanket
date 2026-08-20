export default function MortgageLegalSupportPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Mortgage Legal Support Services
          </h1>
          <p className="text-lg text-accent font-semibold mb-8">
            Legal Report Preparation | Transactions | TSR Search | PDD Collection
          </p>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                We provide end-to-end mortgage legal support for banks, NBFCs,
                and HFCs, covering everything from legal report preparation to
                property document verification. Our dedicated team of advocates
                and legal associates ensures accurate, quality-checked reports
                delivered within strict turnaround times.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                With a pan-India network for on-ground property document
                verification and strong coordination with Sub-Registrar and
                Revenue offices, we are equipped to handle high-volume,
                time-bound mortgage legal work with precision and reliability.
              </p>
            </div>

            <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Our Services</h2>

              <ul className="space-y-4">
                {[
                  "Mortgage Legal Report Preparation",
                  "End-to-End Transaction Support",
                  "Title Search Report (TSR) - Search & Verification",
                  "PDD (Property Document Details) Collection",
                  "Encumbrance & Chain of Title Verification",
                  "Bank / NBFC Panel Empanelment Support",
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
            <h2 className="text-2xl font-bold mb-6 text-foreground">Manpower & Experience</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-foreground mb-3">Dedicated Team</h3>
                <p className="text-foreground/80">
                  A dedicated team of advocates and legal associates focused
                  exclusively on TSR and PDD work.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">Pan-India Network</h3>
                <p className="text-foreground/80">
                  On-ground property document verification across India through
                  our established network.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">
                  Bank, NBFC & HFC Experience
                </h3>
                <p className="text-foreground/80">
                  Deep experience with mortgage legal formats used by banks,
                  NBFCs, and housing finance companies.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-3">Strict TAT Compliance</h3>
                <p className="text-foreground/80">
                  Trained manpower for high-volume, time-bound report delivery
                  with quality checks at every stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}