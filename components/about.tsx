export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">About Us</h2>
          <div className="space-y-6 text-foreground/80 leading-relaxed">
            <p>
              Founded in 2017, our law firm has steadily grown into a trusted and client-focused legal practice known
              for integrity, commitment, and results. We provide comprehensive legal solutions across criminal,
              matrimonial, and corporate matters, combining legal expertise with a strong understanding of industry
              practices and evolving regulatory frameworks.
            </p>
            <p>
              Over the years, we have assisted individuals, families, entrepreneurs, and corporate entities in
              navigating complex legal challenges with clarity and confidence. Our approach is rooted in strategic legal
              thinking, meticulous preparation, and a deep respect for the rights and interests of our clients.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold mb-12 text-foreground">Our Team</h3>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Team Member 1 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-6 bg-accent/10 rounded-lg border-2 border-accent/30 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-accent font-semibold">Photo</p>
                  <p className="text-sm text-foreground/60">To be added</p>
                </div>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">Deepak Agarwal</h4>
              <p className="text-accent font-semibold mb-3">Founder & Senior Advocate</p>
              <p className="text-foreground/70 text-sm">
                Specializing in litigation and corporate law with extensive courtroom experience and strategic legal
                counsel.
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-6 bg-accent/10 rounded-lg border-2 border-accent/30 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-accent font-semibold">Photo</p>
                  <p className="text-sm text-foreground/60">To be added</p>
                </div>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">Team Member</h4>
              <p className="text-accent font-semibold mb-3">Associate Advocate</p>
              <p className="text-foreground/70 text-sm">
                Dedicated to providing comprehensive legal support and client-focused solutions.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Our Philosophy</h3>
            <p className="text-foreground/80 leading-relaxed">
              We believe that legal service is not just about representation—it is about partnership, foresight, and
              trust. We take the time to understand each client's objectives and tailor our strategy accordingly. Our
              strength lies in combining legal precision with practical, business-oriented solutions.
            </p>
          </div>
          <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Our Commitment</h3>
            <ul className="space-y-3 text-foreground/80">
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Transparent and ethical legal advice</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Strong courtroom representation</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Confidentiality and professionalism</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Timely and strategic guidance</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>Client-first service delivery</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
