export default function AreasOfPractice() {
  const practices = [
    {
      title: "Criminal & Litigation",
      description:
        "We have a strong track record in criminal proceedings, representing clients before various courts and forums. Our firm ensures strong, well-prepared representation that protects the interests and reputation of our clients while ensuring due process.",
    },
    {
      title: "Family & Matrimonial Disputes",
      description:
        "We handle marriage disputes, domestic conflicts, maintenance matters, separation, and settlement negotiations with both professionalism and sensitivity. Our focus is on securing fair and sustainable resolutions.",
    },
    {
      title: "Corporate & Commercial Law",
      description:
        "Our firm has wide experience in company law and corporate compliance. We regularly advise on shareholder agreements, employee-related matters, corporate structuring, commercial agreements, policy frameworks, and founders' investments.",
    },
    {
      title: "Mortgage Legal Support Services",
      description:
        "We provide end-to-end mortgage legal support including legal report preparation, Title Search Report (TSR) search and verification, PDD (Property Document Details) collection, and encumbrance and chain-of-title verification. Backed by a dedicated team with pan-India reach and strong coordination with Sub-Registrar and Revenue offices, we support banks, NBFCs, and HFCs with quality-checked reports and strict TAT compliance.",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">Our Areas of Practice</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {practices.map((practice, index) => (
            <div
              key={index}
              className="bg-background rounded-lg border border-border p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold text-primary mb-4">{practice.title}</h3>
              <p className="text-foreground/80 leading-relaxed">{practice.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}