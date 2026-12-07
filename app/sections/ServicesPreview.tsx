import Link from "next/link"
import { ArrowRight, Calculator, FolderDown, Sparkles } from "lucide-react"
import { SERVICE_OFFERINGS } from "@/lib/services-data"

export default function ServicesPreview() {
  return (
    <section
      id="services"
      className="py-14 sm:py-24 bg-white dark:bg-gray-900 border-t border-slate-200/70 dark:border-slate-800/80 transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-400 text-xs font-bold mb-3">
              <Sparkles size={14} />
              <span>Consulting, MVPs &amp; Free Starter Kits</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Services, Cost Estimator &amp;{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 bg-clip-text text-transparent">
                Free Resources
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Need an experienced lead for Mobile Apps, Business or Full-Stack Websites, FinTech payments, AI, or Next.js—or want free production starter kits?
            </p>
          </div>

          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/services#estimator"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <Calculator size={15} />
              <span>Estimate Project Cost</span>
            </Link>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <FolderDown size={15} />
              <span>Free Starter Kits</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICE_OFFERINGS.map((service) => (
            <Link
              key={service.id}
              href="/services"
              className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-5 sm:p-6 hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                    {service.badge}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">{service.timeline}</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>
              <span className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-700/60 text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                <span>View Deliverables</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
