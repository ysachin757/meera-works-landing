// Features — responsive feature card grid, DRY-rendered from content.json items array
// Props: heading (string), items (array of { number, title, description })
// Grid: 1 column mobile → 2 columns tablet (768px) → 3 columns desktop (1024px)
export default function Features({ heading, items }) {
  return (
    <section id="features" className="bg-page-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-ink text-balance mb-12">
          {heading}
        </h2>
        {/* Cards rendered via map — no hardcoded JSX per card, driven entirely by content.json */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ number, title, description }) => (
            <div key={number} className="bg-white border border-stroke rounded-card p-6">
              <span className="block text-brand-green text-sm font-bold tracking-wider mb-3">
                {number}
              </span>
              <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
