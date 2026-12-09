export default function Footer({ text }) {
  return (
    <footer className="bg-ink">
      <section id="about">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          <p className="text-white text-sm">{text}</p>
        </div>
      </section>
    </footer>
  )
}
