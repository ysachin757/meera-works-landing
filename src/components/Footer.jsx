// Footer — dark brand bar at the bottom of the page
// Props: text (string) — tagline from content.json
// id="about" is on <section> inside <footer>, not on <footer> itself,
// so the About nav anchor and "How it works" CTA target a valid section landmark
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
