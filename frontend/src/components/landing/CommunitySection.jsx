import { FiArrowUpRight, FiCode, FiGitBranch, FiStar } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import FalconLogo from '../FalconLogo'
import SectionLabel from './SectionLabel'

function CommunitySection() {
  return (
    <section className="grid min-h-[440px] grid-cols-2 items-center gap-16 border-y border-line bg-soft px-[max(24px,calc((100%-1080px)/2))] py-20 max-md:grid-cols-1 max-md:gap-8 max-sm:px-[18px] max-sm:py-14" id="community">
      <div className="relative mx-auto grid size-[300px] place-items-center rounded-full border border-line-strong max-sm:order-2 max-sm:size-[250px]">
        <div className="absolute inset-7 rounded-full border border-dashed border-line-strong" />
        <div className="absolute inset-16 rounded-full border border-line" />
        <div className="relative z-10 grid size-24 place-items-center rounded-full border border-line bg-surface shadow-lg">
          <FalconLogo compact />
        </div>
        <span className="absolute left-0 top-10 flex items-center gap-2 rounded-full border border-line bg-page px-3 py-2 text-xs font-medium">
          <FiCode className="text-accent" /> Build
        </span>
        <span className="absolute bottom-16 right-0 flex items-center gap-2 rounded-full border border-line bg-page px-3 py-2 text-xs font-medium">
          <FiGitBranch className="text-accent" /> Grow
        </span>
        <span className="absolute bottom-2 left-8 flex items-center gap-2 rounded-full border border-line bg-page px-3 py-2 text-xs font-medium">
          <FiStar className="text-peach" /> Share
        </span>
      </div>
      <div className="max-sm:order-1">
        <SectionLabel number="03">For the curious ones</SectionLabel>
        <h2 className="mt-6 font-display text-[clamp(40px,5vw,62px)] font-semibold leading-[1.06] tracking-[-.07em]">
          Made for people
          <br />
          who <span className="text-accent">make things.</span>
        </h2>
        <p className="mt-5 max-w-[470px] text-base leading-7 text-muted">
          Side projects, ambitious ideas, weekend experiments — the work you
          want to understand better has a place here.
        </p>
        <Link className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent" to="/register">
          Come on in <FiArrowUpRight />
        </Link>
      </div>
    </section>
  )
}

export default CommunitySection
