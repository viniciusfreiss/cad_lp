import HeroForm from './components/HeroForm'
import ModulesAccordion from './components/ModulesAccordion'
import SocialProof from './components/SocialProof'
import MentorShowcase from './components/MentorShowcase'
import FAQ from './components/FAQ'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <HeroForm />
      <SocialProof />
      <ModulesAccordion />
      <MentorShowcase />
      <CTASection />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
