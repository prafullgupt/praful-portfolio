import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Trophy,
} from "lucide-react"
import {
  achievements,
  certifications,
  education,
  experiences,
  experienceStartYear,
  personalInfo,
} from "@/lib/data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "About Praful Gupta — Senior Software Engineer & Team Leader",
  description:
    "Learn about Praful Gupta's 8+ year software engineering career at Samcint Solutions (CreditMitra), Harshit Infosolutions, and Fiserv (Ondot Systems), plus certifications and Golden Book of World Records achievement.",
  path: "/about",
  keywords: [
    "About Praful Gupta",
    "Senior Software Engineer Samcint Solutions",
    "CreditMitra Developer",
    "React Native Architect India",
  ],
  type: "profile",
})

export default function AboutPage() {
  const years = new Date().getFullYear() - experienceStartYear

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${siteUrl}/about`,
    mainEntity: {
      "@id": `${siteUrl}/#person`,
    },
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-14">
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl overflow-hidden border-4 border-blue-500/30 shadow-xl flex-shrink-0">
            <picture>
              <source type="image/webp" srcSet="/images/PrafulGupta-320.webp" />
              <img
                src="/images/PrafulGupta-320.png"
                width={144}
                height={144}
                alt="Praful Gupta - Senior Software Engineer & Team Leader"
                className="w-full h-full object-cover"
              />
            </picture>
          </div>

          <div className="flex-1">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold mb-3">
              {years}+ Years of Production Software Engineering
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
              About {personalInfo.name}
            </h1>
            <p className="text-sm sm:text-base font-semibold text-blue-600 dark:text-blue-400 mb-3">
              {personalInfo.title}
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {personalInfo.about}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                <span>View Case Studies</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors"
              >
                <span>Read Engineering Guides</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500 transition-colors"
              >
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5 mb-6">
            <Briefcase className="text-blue-500" size={24} />
            <span>Professional Experience</span>
          </h2>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400">
                        <Building2 size={14} />
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800/60">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {exp.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {exp.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-6">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <GraduationCap className="text-blue-500" size={22} />
              <span>Academic Education</span>
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                    {edu.year}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-6">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Award className="text-purple-500" size={22} />
              <span>Certifications</span>
            </h2>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {cert.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {cert.institution}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400 flex-shrink-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-3xl border border-amber-300/40 dark:border-amber-500/30 bg-amber-50/40 dark:bg-amber-950/20 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Trophy className="text-amber-500" size={22} />
            <span>Key Achievements &amp; Recognition</span>
          </h2>
          <ul className="space-y-2.5">
            {achievements.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <SponsoredAdSection />
    </main>
  )
}
