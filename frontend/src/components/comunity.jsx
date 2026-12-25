import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCode,
  FiGithub,
} from 'react-icons/fi'

function Community() {
  return (
    <section className="mx-auto w-[min(1120px,calc(100%-40px))] py-16 sm:py-10">

      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-7 py-12 sm:px-12 sm:py-16">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-indigo-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-indigo-50 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">

          {/* Content */}
          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
              <FiCode size={14} />
              BUILD AND GROW
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Made for people
              <br className="hidden sm:block" />
              who <span className="text-indigo-700">make things.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
              Your projects tell a story. Explore your code,
              understand your work, and keep building with confidence.
            </p>

            <div className="mt-7 flex items-center gap-3 text-xs font-medium text-slate-500">
              <FiGithub size={16} className="text-indigo-700" />
              Built around the projects you care about.
            </div>

          </div>

          {/* CTA */}
          <div className="relative shrink-0">

            <Link
              to="/signup"
              className="group inline-flex min-h-14 items-center justify-center gap-4 rounded-xl bg-indigo-700 px-7 text-sm font-semibold text-white shadow-lg shadow-indigo-700/15 transition duration-300 hover:-translate-y-1 hover:bg-indigo-800 hover:shadow-xl"
            >
              Join Falqen

              <span className="grid size-7 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                <FiArrowRight size={16} />
              </span>
            </Link>

            <p className="mt-3 text-center text-xs text-slate-500">
              Start exploring your projects.
            </p>

          </div>

        </div>

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-indigo-700 via-indigo-400 to-transparent" />

      </div>

    </section>
  )
}

export default Community