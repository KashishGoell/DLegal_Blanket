"use client"

export default function QueryCTA() {
  const handleQueryClick = () => {
    window.open("https://forms.gle/BHi5bTdaet9W7Xhc6", "_blank")
  }

  return (
    <section className="py-24 md:py-40 bg-gradient-to-b from-primary to-primary/95 text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_white_1px,_transparent_1px)] bg-[length:40px_40px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-8 text-balance leading-tight">
          Have a Query?
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/85 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Get in touch with our legal experts. We're here to help you navigate your legal challenges with confidence and
          expertise.
        </p>
        <button
          onClick={handleQueryClick}
          className="inline-block bg-accent hover:bg-accent/90 text-primary font-bold py-4 px-12 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl text-lg"
        >
          Submit Your Query
        </button>
      </div>
    </section>
  )
}
