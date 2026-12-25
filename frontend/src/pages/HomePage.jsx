import Comunity from '../components/comunity'
import FAQ from '../components/faq'
import { FeatureCards } from '../components/card'
import Hero from '../components/hero'

function HomePage() {
  return (
    <main>

      {/* Hero */}
      <Hero />

      {/* Features */}
      <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">

        <div className="mx-auto w-[min(1120px,calc(100%-40px))]">

          <div className="max-w-2xl">

            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
              <span className="h-px w-6 bg-indigo-700" />
              Simple tools, better understanding
            </p>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Everything you need to
              <br className="hidden sm:block" />
              <span className="text-indigo-700"> understand your code.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Explore your repositories, navigate through your projects
              and make sense of the code you've built.
              Spend less time searching and more time understanding.
            </p>

          </div>

          <FeatureCards />

        </div>

      </section>

      {/* Community CTA */}
      <Comunity />

      {/* FAQ */}
      <FAQ />

    </main>
  )
}

export default HomePage