import Hero from "./sections/Hero"
import About from "./sections/About"
import Experience from "./sections/Experience"
import Skills from "./sections/Skills"
import Projects from "./sections/Projects"
import FeaturedArticles from "./sections/FeaturedArticles"
import FeaturedTools from "./sections/FeaturedTools"
import Education from "./sections/Education"
import Contact from "./sections/Contact"
import TechCursor from "./components/TechCursor"

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <FeaturedArticles />
      <FeaturedTools />
      <Education />
      <Contact />
      <TechCursor />
    </main>
  )
}
