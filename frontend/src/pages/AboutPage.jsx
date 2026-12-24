import { FiBookOpen, FiGitBranch, FiSearch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import SectionLabel from '../components/landing/SectionLabel'

const principles = [
  {
    icon: FiSearch,
    title: 'Start with understanding',
    description: 'Good work gets easier when you can see how the pieces of a codebase fit together.',
  },
  {
    icon: FiGitBranch,
    title: 'Keep your work yours',
    description: 'Your repositories are the starting point. Falqen helps you make more of what you build.',
  },
  {
    icon: FiBookOpen,
    title: 'Learn by exploring',
    description: 'Follow the connections in your projects, ask better questions, and grow your understanding.',
  },
]

function AboutPage() {
  return (
    <main>
      <section className="mx-auto grid w-[min(1180px,calc(100%-48px))] grid-cols-[1.05fr_.95fr] items-center gap-16 py-24 max-lg:gap-10 max-md:grid-cols-1 max-md:py-16 max-sm:w-[calc(100%-36px)] max-sm:py-12">
        <div>
          <SectionLabel number="ABOUT FALQEN">A clearer view of your work</SectionLabel>
          <h1 className="mt-7 max-w-[720px] font-display text-[clamp(48px,7vw,82px)] font-semibold leading-[1.03] tracking-[-.075em]">
            Your codebase,
            <br />
            <span className="text-accent">understood.</span>
          </h1>
          <p className="mt-7 max-w-[560px] text-base leading-7 text-muted">
            Falqen helps developers get to know the code they work with: connect
            a repository, explore how it fits together, and build confidence
            explaining the choices behind it.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link className="inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-6 text-sm font-semibold text-page transition hover:-translate-y-0.5" to="/register">
              Get started
            </Link>
            <Link className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line-strong px-6 text-sm font-semibold transition hover:border-accent hover:text-accent" to="/login">
              Sign in
            </Link>
          </div>
        </div>
        <div className="relative min-h-[390px] overflow-hidden rounded-[28px] border border-line bg-soft p-8 max-sm:min-h-[330px] max-sm:p-5">
          <div className="absolute -right-20 -top-20 size-64 rounded-full border border-line-strong/70" />
          <div className="absolute -right-7 -top-7 size-40 rounded-full border border-dashed border-line-strong/70" />
          <div className="relative flex min-h-[326px] flex-col justify-between max-sm:min-h-[285px]">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-extrabold tracking-[-.06em]">falqen</span>
              <span className="rounded-full border border-line-strong bg-surface px-3 py-1.5 font-mono text-[10px] tracking-wide text-muted">
                BUILT FOR THE CURIOUS
              </span>
            </div>
            <div className="max-w-[390px]">
              <span className="font-mono text-xs uppercase tracking-[.14em] text-accent">From code to clarity</span>
              <p className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-.05em] max-sm:text-2xl">
                Make sense of the work you’re proud to build.
              </p>
            </div>
            <p className="border-t border-line-strong pt-5 text-sm text-muted">
              One repository at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft px-6 py-24 max-sm:px-[18px] max-sm:py-16">
        <div className="mx-auto max-w-[1180px]">
          <SectionLabel number="WHAT MATTERS">A useful tool should feel simple</SectionLabel>
          <div className="mt-8 grid grid-cols-3 gap-5 max-md:grid-cols-1">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <article className="rounded-2xl border border-line bg-surface p-7 max-sm:p-6" key={title}>
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted">0{index + 1}</span>
                </div>
                <h2 className="mt-8 font-display text-xl font-semibold tracking-[-.04em]">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-[min(1180px,calc(100%-48px))] flex-wrap items-center justify-between gap-8 py-20 max-sm:w-[calc(100%-36px)] max-sm:py-14">
        <div>
          <SectionLabel number="YOUR NEXT STEP">Bring a project with you</SectionLabel>
          <h2 className="mt-5 font-display text-[clamp(36px,5vw,56px)] font-semibold leading-[1.06] tracking-[-.07em]">
            Start with what
            <br />
            you’re building.
          </h2>
        </div>
        <Link className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-ink px-6 text-sm font-semibold text-page transition hover:-translate-y-0.5" to="/register">
          Create an account
        </Link>
      </section>
    </main>
  )
}

export default AboutPage
