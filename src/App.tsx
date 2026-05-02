import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import ServiceHighlights from './components/ServiceHighlights'
import Stats from './components/Stats'
import FeaturedServices from './components/FeaturedServices'
import TrustBadges from './components/TrustBadges'
import CategoryGrid from './components/CategoryGrid'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ServiceHighlights />
        <Stats />
        <FeaturedServices />
        <TrustBadges />
        <CategoryGrid />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
