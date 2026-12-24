import { FiArrowDownRight, FiArrowRight, FiCode, FiGitBranch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import CodeMapCanvas from './CodeMapCanvas'
import SectionLabel from './SectionLabel'

function CodeMapPreview() {
  return (
    <div
      className="relative mx-auto flex min-h-[520px] w-full max-w-[590px] items-center justify-center max-md:min-h-[450px] max-sm:min-h-[390px]"
      role="img"
      aria-label="An illustration of connected code files around a repository"
    >
      <CodeMapCanvas />
      <div className="absolute left-[2%] top-[19%] z-10 rounded-xl border border-line bg-surface/95 px-3 py-2.5 shadow-lg backdrop-blur-sm max-sm:left-0">
        <p className="font-mono text-[10px] text-accent">src/auth/</p>
        <p className="mt-1 text-xs font-medium text-ink-soft">AuthService.java</p>
      </div>

      <div className="absolute right-[1%] top-[25%] z-10 rounded-xl border border-line bg-surface/95 px-3 py-2.5 shadow-lg backdrop-blur-sm max-sm:right-0">
        <p className="font-mono text-[10px] text-green">api/</p>
        <p className="mt-1 text-xs font-medium text-ink-soft">authController.js</p>
      </div>

      <div className="absolute bottom-[17%] left-[5%] z-10 rounded-xl border border-line bg-surface/95 px-3 py-2.5 shadow-lg backdrop-blur-sm max-sm:bottom-[12%] max-sm:left-0">
        <p className="font-mono text-[10px] text-peach">models/</p>
        <p className="mt-1 text-xs font-medium text-ink-soft">Repository.java</p>
      </div>

      <div className="relative z-20 w-[72%] max-w-[360px] rounded-2xl border border-line bg-surface/95 p-5 shadow-[0_24px_70px_rgba(0,0,0,.35)] backdrop-blur-md max-sm:w-[76%]">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
              <FiGitBranch />
            </span>
            <div>
              <p className="text-sm font-semibold">Repository map</p>
              <p className="mt-0.5 text-xs text-muted">sample-project / auth</p>
            </div>
          </div>
          <FiCode className="size-4 text-muted" />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="rounded-lg bg-soft px-3 py-2 text-xs text-ink-soft">Files</span>
          <span className="rounded-lg bg-soft px-3 py-2 text-xs text-ink-soft">Modules</span>
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">
          Follow the relationships that make a codebase work.
        </p>
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <section className="mx-auto grid min-h-[650px] w-[min(1240px,calc(100%-48px))] grid-cols-[.95fr_1.05fr] items-center gap-8 py-16 max-lg:min-h-[580px] max-md:grid-cols-1 max-md:gap-0 max-md:py-12 max-sm:w-[calc(100%-36px)]">
      <div className="relative z-10 pb-8 max-md:pb-0">
        <SectionLabel number="FALQEN">Built for developers who build</SectionLabel>
        <h1 className="mt-7 font-display text-[clamp(50px,7vw,80px)] font-semibold leading-[1.03] tracking-[-.075em]">
          Know your code.
          <br />
          <span className="text-accent">Own your craft.</span>
        </h1>
        <p className="mt-6 max-w-[490px] text-base leading-7 text-muted">
          Understand your GitHub repositories, explore how your code fits
          together, and build confidence explaining the work you do.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-ink px-6 text-sm font-semibold text-page transition hover:-translate-y-0.5" to="/register">
            Explore Falqen <FiArrowRight />
          </Link>
          <a className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition hover:text-accent" href="#how-it-works">
            See how it works <FiArrowDownRight />
          </a>
        </div>
        <div className="mt-9 border-t border-line pt-5 text-sm text-muted">
          Built for developers. Inspired by the way you build.
        </div>
      </div>
      <CodeMapPreview />
    </section>
  )
}

export default HeroSection
