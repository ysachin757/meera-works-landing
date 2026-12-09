// Hero — full-width landing section with two-column layout on desktop, stacked on mobile
// Props: eyebrow, headline, description, cta, secondary — all sourced from content.json
// Section id="home" is the anchor target for the logo link and Home nav item
export default function Hero({ eyebrow, headline, description, cta, secondary }) {
  return (
    <section id="home" className="bg-page-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Text column */}
          <div>
            <p className="text-brand-green text-sm font-bold tracking-widest uppercase mb-4">
              {eyebrow}
            </p>
            <h1 className="text-hero-mobile lg:text-hero-desktop text-ink font-extrabold leading-tight text-balance mb-6">
              {headline}
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-8">
              {description}
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#features"
                className="inline-block bg-brand-green text-white font-bold px-7 py-3 rounded-lg hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              >
                {cta}
              </a>
              <a
                href="#about"
                className="text-brand-green font-bold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green rounded"
              >
                {secondary}
              </a>
            </div>
          </div>

          {/* Image column — visible at ALL viewport sizes */}
          <div className="flex justify-center">
            <img
              src="/workspace.svg"
              alt="Meera Works dashboard preview"
              className="w-full max-w-[560px]"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
