import Hero from "./sections/Hero"
import About from "./sections/About"
import Experience from "./sections/Experience"
import Skills from "./sections/Skills"
import Engineering3DStage from "./components/Engineering3DStage"
import Projects from "./sections/Projects"
import FeaturedArticles from "./sections/FeaturedArticles"
import FeaturedTools from "./sections/FeaturedTools"
import Education from "./sections/Education"
import FeaturedGames from "./sections/FeaturedGames"
import ServicesPreview from "./sections/ServicesPreview"
import Contact from "./sections/Contact"
import SponsoredAdSection from "./components/SponsoredAdSection"
import TechCursor from "./components/TechCursor"

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Engineering3DStage />
      <Projects />
      <FeaturedArticles />
      <FeaturedTools />
      <Education />
      <FeaturedGames />
      <ServicesPreview />
      <Contact />
      <SponsoredAdSection />
      <TechCursor />
    </main>
  )
}
