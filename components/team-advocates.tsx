export default function TeamAdvocates() {
  const featuredAdvocates = [
    {
      name: "Deepak Agrawal",
      title: "Founder & Advocate",
      qualifications: "B.Com, LLB, LLM",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Deepak%20PIC-iGR44xGo0wKqxHzb9MGl8XMYfhtmIr.jpeg",
    },
    {
      name: "Pradeep Nirvan",
      title: "Advocate",
      qualifications: "M.A., LLB",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pradeep%20Nirvan-leqaDc73wCqiO0UcqwMhEUPIAifw8X.jpg",
    },
  ]

  const otherMembers = [
    { name: "Naman Goel", title: "Advocate" },
    { name: "CA Geeta Narang", title: "Chartered Accountant" },
    { name: "Prashant Kumar", title: "Associate Company Secretary" },
    { name: "Vijay Kumar", title: "Audit Consultant" },
    { name: "Hemendra Kumar", title: "Audit Consultant" },
  ]

  return (
    <section className="py-24 md:py-32 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Team
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-accent/0 via-accent to-accent/0 mx-auto rounded-full" />
        </div>

        {/* Featured Advocates */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-24">
          {featuredAdvocates.map((advocate, index) => (
            <div key={index} className="text-center">
              <div className="mb-8 overflow-hidden rounded-2xl shadow-lg">
                <img
                  src={advocate.image}
                  alt={advocate.name}
                  className="w-full h-80 object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">
                {advocate.name}
              </h3>
              <p className="text-lg font-semibold text-accent mb-2">
                {advocate.title}
              </p>
              <p className="text-foreground/70 text-sm">
                {advocate.qualifications}
              </p>
            </div>
          ))}
        </div>

        {/* Associates & Consultants */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-xl font-semibold text-primary mb-10 text-center">
            Associates & Consultants
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherMembers.map((member, index) => (
              <div
                key={index}
                className="group rounded-2xl border bg-card p-6 shadow-sm
                           transition-all duration-300
                           hover:shadow-lg hover:-translate-y-1"
              >
                <div className="h-1 w-12 bg-accent rounded-full mb-6 transition-all group-hover:w-16" />

                <h4 className="text-lg font-semibold text-primary mb-2">
                  {member.name}
                </h4>

                <p className="text-sm font-semibold text-accent">
                  {member.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
