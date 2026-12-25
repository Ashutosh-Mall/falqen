import {
  FiArrowRight,
  FiArrowUpRight,
  FiCode,
  FiFile,
  FiFolder,
  FiGithub,
  FiGitBranch,
  FiLayers,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'

const orbitCards = [
  { className: 'left-0 top-[13%]', icon: FiCode, label: 'Components', detail: 'Hero.jsx · Card.jsx' },
  { className: 'right-0 top-[15%]', icon: FiFile, label: 'Pages', detail: 'HomePage.jsx · AboutPage.jsx' },
  { className: 'bottom-[10%] left-0', icon: FiLayers, label: 'Project data', detail: 'content.js · FAQ' },
  { className: 'bottom-[9%] right-0', icon: FiFolder, label: 'Styles & docs', detail: 'index.css · README.md' },
]

function OrbitCard({ className, icon: Icon, label, detail, delay }) {
  return (
    <div
      className={`falqen-float absolute z-20 hidden w-[156px] rounded-xl border border-slate-200 bg-white/90 p-3 shadow-lg shadow-black/10 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-600/50 xl:block ${className}`}
      style={{ animationDelay: delay }}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-700">
          <Icon size={15} />
        </span>
        <p className="truncate text-[11px] font-semibold text-slate-800">{label}</p>
      </div>
      <p className="mt-2 truncate pl-10 font-mono text-[10px] text-slate-600">{detail}</p>
    </div>
  )
}

function RepositoryCanvas() {
  return (
    <div className="relative flex min-h-[440px] items-center justify-center sm:min-h-[480px] xl:min-h-[500px]">
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-indigo-50/40 blur-3xl" />

      <svg
        className="pointer-events-none absolute inset-0 hidden size-full text-indigo-600/40 xl:block"
        viewBox="0 0 600 580"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse className="falqen-orbit" cx="300" cy="275" rx="226" ry="188" fill="none" stroke="currentColor" strokeDasharray="2 9" />
        <g className="falqen-flow" fill="none" stroke="currentColor" strokeDasharray="4 8" strokeWidth="1.5">
          <path d="M248 205C205 154 164 126 107 104" />
          <path d="M352 205C395 154 436 126 493 104" />
          <path d="M248 345C205 397 164 430 107 469" />
          <path d="M352 345C395 397 436 430 493 469" />
          <path d="M300 236C300 270 300 292 300 323" />
        </g>
        {[[107, 104], [493, 104], [107, 469], [493, 469], [300, 323]].map(([cx, cy], index) => (
          <circle className={index % 2 === 0 ? 'animate-pulse' : ''} cx={cx} cy={cy} fill="currentColor" key={`${cx}-${cy}`} r="3" />
        ))}
      </svg>

      {orbitCards.map((card, index) => (
        <OrbitCard {...card} delay={`${index * -1.4}s`} key={card.label} />
      ))}

      <article className="falqen-enter absolute left-3 right-3 top-[16%] z-10 mx-auto max-w-[236px] rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
            <FiGithub size={19} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">falqen</p>
            <p className="truncate text-[10px] text-slate-600">@Ashutosh-Mall</p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-slate-600">
            <FiGitBranch className="text-indigo-700" aria-hidden="true" />
            main
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
          <span className="text-[10px] uppercase tracking-wider text-slate-600">Repository</span>
          <span className="font-mono text-[10px] text-indigo-700">18 files</span>
        </div>
        <div className="mt-2 flex gap-1.5">
          {['components', 'pages', 'data'].map((folder) => (
            <span className="rounded-md bg-slate-50 px-2 py-1 font-mono text-[9px] text-slate-600" key={folder}>{folder}/</span>
          ))}
        </div>
      </article>

      <article className="falqen-enter absolute left-3 right-3 top-[55%] z-10 mx-auto max-w-[330px] rounded-xl border border-slate-200 bg-white/95 p-3 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1">
        <header className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <FiFile className="shrink-0 text-indigo-700" aria-hidden="true" />
            <span className="truncate font-mono text-[10px] font-semibold text-slate-800">src/components/hero.jsx</span>
          </div>
          <span className="shrink-0 rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[9px] text-indigo-700">JSX</span>
        </header>
        <div className="mt-2.5 space-y-1.5 font-mono text-[9px] leading-4 sm:text-[10px]">
          <p className="truncate"><span className="mr-2 text-slate-600">01</span><span className="text-indigo-700">export default</span> function Hero() {'{'}</p>
          <p className="truncate"><span className="mr-2 text-slate-600">02</span>  <span className="text-indigo-700">return</span> &lt;RepositoryMap /&gt;</p>
          <p className="truncate"><span className="mr-2 text-slate-600">03</span>{'}'}</p>
        </div>
      </article>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-50">
      <style>{`
        @keyframes falqen-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes falqen-flow {
          to { stroke-dashoffset: -48; }
        }
        @keyframes falqen-orbit {
          to { transform: rotate(360deg); }
        }
        @keyframes falqen-enter {
          from { opacity: 0; translate: 0 10px; }
          to { opacity: 1; translate: 0 0; }
        }
        .falqen-float { animation: falqen-float 6s ease-in-out infinite; }
        .falqen-flow { animation: falqen-flow 16s linear infinite; }
        .falqen-orbit { transform-box: fill-box; transform-origin: center; animation: falqen-orbit 90s linear infinite; }
        .falqen-enter { animation: falqen-enter 700ms ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .falqen-float, .falqen-flow, .falqen-orbit, .falqen-enter { animation: none; }
        }
      `}</style>

      <div className="pointer-events-none absolute -left-40 -top-32 size-[460px] rounded-full bg-indigo-50/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -right-32 size-[460px] rounded-full bg-indigo-100/30 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 sm:py-12 xl:min-h-[560px] xl:grid-cols-2 xl:gap-16 xl:px-10 xl:py-6">
        <div className="falqen-enter max-w-xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-indigo-700 sm:text-xs">
            <span className="h-px w-7 bg-indigo-700" />
            FALQEN — BUILT FOR DEVELOPERS WHO BUILD
          </p>

          <h1 className="mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.06em] text-slate-950 sm:text-6xl xl:text-7xl">
            Know your code.
            <span className="mt-2 block text-indigo-700">Own your craft.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Explore your GitHub repositories, understand unfamiliar code, and
            discover how everything connects. Build confidence in the work you create.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-indigo-700 px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-800 sm:px-6"
              to="/signup"
            >
              Explore Falqen
              <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-medium text-slate-800 transition hover:border-indigo-600/50 hover:text-indigo-700 sm:px-6"
              to="/about"
            >
              See how it works
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <RepositoryCanvas />
      </div>
    </section>
  )
}

export default Hero