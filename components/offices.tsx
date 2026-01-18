export default function Offices() {
  const offices = [
    {
      title: "Chamber",
      location: "Patiala House Courts, New Delhi",
      address: "New Delhi",
      chamber: "246A",
    },
    {
      title: "Office & Communication Address",
      location: "W-701, Amrapali Zodiac",
      address: "Sector-120, Noida",
    },
  ]

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Offices
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-accent/0 via-accent to-accent/0 mx-auto rounded-full" />
        </div>

        {/* Office Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {offices.map((office, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl border border-border p-10 shadow-sm
                         hover:shadow-xl hover:border-accent/40
                         transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl
                                flex items-center justify-center flex-shrink-0
                                group-hover:from-accent/30 group-hover:to-accent/20
                                transition-all duration-300">
                  <div className="w-7 h-7 bg-accent rounded-full" />
                </div>
                <h3 className="text-2xl font-bold text-primary">
                  {office.title}
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">
                    Location
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {office.location}
                  </p>
                  <p className="text-foreground/60 text-sm mt-1">
                    {office.address}
                  </p>
                </div>

                {office.chamber && (
                  <div>
                    <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">
                      Chamber
                    </p>
                    <p className="text-lg font-semibold text-foreground">
                      {office.chamber}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-20 grid md:grid-cols-2 gap-10 text-center">
          {/* WhatsApp */}
          <div>
            <p className="text-foreground/60 text-sm font-medium mb-3 uppercase tracking-wide">
              For Inquiries 
            </p>

            <a
              href="https://wa.me/918881113434"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3
                         text-lg font-semibold text-accent
                         hover:text-accent/80 transition-colors"
            >
              {/* WhatsApp Official Green Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                className="w-6 h-6"
                fill="#25D366"
              >
                <path d="M16 2.67C8.64 2.67 2.67 8.64 2.67 16c0 2.35.61 4.56 1.67 6.48L2.67 29.33l7.05-1.85c1.87 1.02 4.01 1.6 6.28 1.6 7.36 0 13.33-5.97 13.33-13.33S23.36 2.67 16 2.67zm0 24.2c-2.05 0-3.97-.55-5.64-1.51l-.4-.23-4.19 1.1 1.12-4.08-.26-.42a10.53 10.53 0 01-1.58-5.57c0-5.84 4.75-10.59 10.59-10.59 5.84 0 10.59 4.75 10.59 10.59 0 5.84-4.75 10.59-10.59 10.59z" />
                <path d="M19.11 17.21c-.28-.14-1.64-.81-1.9-.9-.26-.1-.45-.14-.64.14-.19.28-.73.9-.9 1.09-.16.19-.33.21-.61.07-.28-.14-1.19-.44-2.26-1.4-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.28-1 1-1 2.43 0 1.43 1.02 2.8 1.16 3 .14.19 2.01 3.07 4.88 4.3.68.29 1.21.46 1.62.59.68.21 1.3.18 1.79.11.55-.08 1.64-.67 1.87-1.32.23-.64.23-1.19.16-1.32-.07-.12-.26-.19-.54-.33z" />
              </svg>

              +91 8881113434
            </a>
          </div>

          {/* Email */}
          <div>
            <p className="text-foreground/60 text-sm font-medium mb-3 uppercase tracking-wide">
              Email
            </p>
            <a
              href="mailto:dlegalblanket@gmail.com"
              className="text-lg font-semibold text-accent hover:text-accent/80 transition-colors"
            >
              dlegalblanket@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
