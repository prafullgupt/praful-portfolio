import Hero from "./sections/Hero"
import About from "./sections/About"
import Experience from "./sections/Experience"
import Skills from "./sections/Skills"
import Engineering3DStage from "./components/Engineering3DStage"
import Projects from "./sections/Projects"
import FeaturedArticles from "./sections/FeaturedArticles"
import FeaturedTools from "./sections/FeaturedTools"
import Education from "./sections/Education"
import Contact from "./sections/Contact"
import GoogleAd from "./components/GoogleAd"
import TechCursor from "./components/TechCursor"

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Engineering3DStage />
      <Projects />
      <FeaturedArticles />
      <FeaturedTools />
      <Education />
      <Contact />
      <section
        aria-label="Sponsored Advertisement"
        className="bg-slate-900 dark:bg-gray-950 border-t border-slate-800/80 py-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GoogleAd
            slot="2435282524"
            format="auto"
            responsive={true}
            className="!bg-slate-800/60 !border-slate-700/80"
          />
        </div>
      </section>
      <TechCursor />
    </main>
  )
}
