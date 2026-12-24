import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import CommunitySection from '../components/landing/CommunitySection'
import FAQSection from '../components/landing/FAQSection'
import FeatureSection from '../components/landing/FeatureSection'
import HeroSection from '../components/landing/HeroSection'

function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeatureSection />
      <section className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.85fr_1.15fr] items-center gap-16 py-24 max-md:grid-cols-1 max-md:gap-9 max-sm:w-[calc(100%-36px)] max-sm:py-16" id="how-it-works">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.12em] text-accent">02 / How it works</p>
          <h2 className="mt-6 font-display text-[clamp(40px,5vw,60px)] font-semibold leading-[1.06] tracking-[-.07em]">
            From repository
            <br />
            to understanding.
          </h2>
          <p className="mt-5 max-w-[440px] text-base leading-7 text-muted">
            Connect a project, explore its code, and use what you learn to tell
            the story behind your work.
          </p>
          <Link className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl border border-line-strong px-5 text-sm font-semibold transition hover:border-accent hover:text-accent" to="/register">
            Start exploring <FiArrowRight />
          </Link>
        </div>
        <ol className="rounded-2xl border border-line bg-surface px-7 py-3 max-sm:px-5">
          {[
            ['01', 'Connect GitHub', 'Bring a repository into your workspace.'],
            ['02', 'Explore your code', 'Follow the structure and ask questions.'],
            ['03', 'Get ready to share', 'Practice explaining the work you’ve done.'],
          ].map(([number, title, description]) => (
            <li className="grid min-h-24 grid-cols-[38px_1fr] items-center gap-4 border-b border-line last:border-0" key={number}>
              <span className="font-mono text-sm text-accent">{number}</span>
              <div>
                <h3 className="font-display text-base font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <CommunitySection />
      <FAQSection />
      <section className="mx-auto flex w-[min(1160px,calc(100%-48px))] flex-wrap items-center justify-between gap-8 py-20 max-sm:w-[calc(100%-36px)] max-sm:py-14">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.12em] text-accent">Your next chapter</p>
          <h2 className="mt-5 font-display text-[clamp(38px,5vw,58px)] font-semibold leading-[1.06] tracking-[-.07em]">
            Ready when you are.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            Start with a repository, explore how it fits together, and build confidence explaining the work you’ve done.
          </p>
        </div>
        <Link className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-ink px-6 text-sm font-semibold text-page transition hover:-translate-y-0.5" to="/register">
          Create an account <FiArrowRight />
        </Link>
      </section>
    </main>
  )
}

export default HomePage
