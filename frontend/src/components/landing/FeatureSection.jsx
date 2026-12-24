import { FiCode, FiGitBranch, FiMessageSquare } from 'react-icons/fi'
import SectionLabel from './SectionLabel'

const features = [
  {
    icon: FiGitBranch,
    title: 'Bring your code together',
    description: 'Connect a GitHub repository and start from the projects you already know.',
    label: 'YOUR REPOSITORIES',
  },
  {
    icon: FiCode,
    title: 'Follow the connections',
    description: 'Explore the structure of a codebase and ask questions as you go.',
    label: 'CODE EXPLORATION',
  },
  {
    icon: FiMessageSquare,
    title: 'Practice your story',
    description: 'Use your own projects to get more comfortable talking about your work.',
    label: 'INTERVIEW PRACTICE',
  },
]

function FeatureSection() {
  return (
    <section className="bg-soft px-6 py-24 max-sm:px-[18px] max-sm:py-16" id="why-falqen">
      <div className="mx-auto max-w-[1180px]">
        <SectionLabel number="01">Built for developers</SectionLabel>
        <div className="mt-7 grid grid-cols-[1fr_.7fr] items-end gap-12 max-md:grid-cols-1 max-md:gap-5">
          <h2 className="font-display text-[clamp(42px,5.5vw,68px)] font-semibold leading-[1.05] tracking-[-.07em]">
            Your code.
            <br />
            <span className="text-accent">Understood.</span>
          </h2>
          <p className="max-w-[440px] pb-2 text-base leading-7 text-muted">
            A useful place to explore your repositories, make sense of the
            details, and prepare to share what you’ve learned.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1">
          {features.map(({ icon: Icon, title, description, label }, index) => (
            <article className="flex min-h-[250px] flex-col rounded-2xl border border-line bg-surface p-7 transition hover:-translate-y-1 hover:border-line-strong max-sm:min-h-0" key={title}>
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-page text-accent">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-7 font-display text-xl font-semibold tracking-[-.04em]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              <span className="mt-auto pt-6 font-mono text-[10px] tracking-[.1em] text-accent">{label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureSection
