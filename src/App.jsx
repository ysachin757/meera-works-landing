// App — root assembly component; contains no state or logic
// All copy is read from content.json (single source of truth) and passed as props
// Component tree: Header → main (Hero + Features) → Footer
import Header   from './components/Header.jsx'
import Hero     from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Footer   from './components/Footer.jsx'
import content  from './content.json'

export default function App() {
  return (
    <>
      <Header brand={content.brand} nav={content.nav} />
      <main>
        <Hero
          eyebrow={content.eyebrow}
          headline={content.headline}
          description={content.description}
          cta={content.cta}
          secondary={content.secondary}
        />
        <Features heading={content.featureHeading} items={content.features} />
      </main>
      <Footer text={content.footer} />
    </>
  )
}
