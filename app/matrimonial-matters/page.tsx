export default function MatrimonialMattersPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
            Matrimonial Matters
          </h1>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                D'Legal Blanket provides comprehensive legal services in
                matrimonial and family law matters. We understand the sensitive
                nature of these cases and provide compassionate, professional
                guidance through every step of the process.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Our experienced advocates handle complex family law issues with
                expertise, ensuring your rights and interests are protected
                while maintaining dignity and confidentiality.
              </p>
            </div>

            <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                Our Services
              </h2>

              <ul className="space-y-4">
                {[
                  "Mutual Consent Divorce Procedure",
                  "Annulment of Marriage",
                  "Contested Divorce",
                  "Foreign Divorce",
                  "NRI Legal Services",
                  "498A & Allied Criminal Proceedings",
                  "Maintenance (Interim & Permanent)",
                  "Child Custody & Visitation Rights",
                  "Judicial Separation",
                ].map((service) => (
                  <li key={service} className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-foreground/80">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed Sections */}
          <div className="space-y-8">
            {[
              {
                title: "Mutual Consent Divorce Procedure",
                text:
                  "Mutual Consent Divorce was introduced through amendment to the Hindu Marriage Act in 1976. It provides relief to couples by avoiding prolonged litigation.",
              },
              {
                title: "Annulment of Marriage",
                text:
                  "Annulment declares a marriage null and void on legally recognized grounds such as fraud or prior subsisting marriage.",
              },
              {
                title: "Contested Divorce",
                text:
                  "Contested divorce involves court proceedings where one spouse seeks dissolution based on statutory grounds.",
              },
              {
                title: "Foreign Divorce",
                text:
                  "We advise on validity and enforceability of foreign divorce decrees under Indian law.",
              },
              {
                title: "NRI Legal Services",
                text:
                  "We assist NRIs with divorce, custody, and matrimonial disputes involving Indian jurisdiction.",
              },
              {
                title: "498A & Allied Criminal Proceedings",
                text:
                  "We represent clients in criminal matrimonial cases including Section 498A IPC and related provisions.",
              },
              {
                title: "Maintenance",
                text:
                  "Maintenance ensures financial support to a spouse lacking sufficient means, either interim or permanent.",
              },
              {
                title: "Child Custody",
                text:
                  "Custody matters are decided with the welfare of the child as the paramount consideration.",
              },
              {
                title: "Judicial Separation",
                text:
                  "Judicial separation allows spouses to live apart without dissolving the marriage.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-primary/5 rounded-lg p-8 border border-primary/20"
              >
                <h2 className="text-2xl font-bold mb-4 text-foreground">
                  {item.title}
                </h2>
                <p className="text-foreground/80">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
