import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiCode, FiGitBranch, FiBookOpen } from 'react-icons/fi'

const principles = [
  {
    icon: FiCode,
    title: 'Explore with clarity',
    description: 'Navigate your repositories and understand the code that makes your projects work.',
  },
  {
    icon: FiGitBranch,
    title: 'See the bigger picture',
    description: 'Discover how different files and components relate to one another.',
  },
  {
    icon: FiBookOpen,
    title: 'Learn as you explore',
    description: 'Build a better understanding of your projects through hands-on exploration.',
  },
]

function AboutPage() {
  return (
    <main className="overflow-hidden">
      <section className="relative mx-auto grid min-h-[75vh] w-full max-w-7xl content-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <p className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-indigo-700">
            <span className="h-px w-8 bg-indigo-700" />
            About Falqen
          </p>

          <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Your projects have a story.
            <span className="text-indigo-700"> Understand every part of it.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Falqen makes exploring GitHub repositories easier. Navigate through
            your projects, understand how the pieces fit together, and get more
            out of the code you build.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/signup"
              className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-indigo-700 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-800"
            >
              Get started
              <FiArrowUpRight className="text-lg" />
            </Link>

            <Link
              to="/"
              className="inline-flex min-h-12 items-center rounded-xl border border-slate-200 px-6 text-sm font-semibold text-slate-700 transition hover:border-indigo-700 hover:text-indigo-700"
            >
              Explore Falqen
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-indigo-100/60 blur-3xl" />

          <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
                  Repository explorer
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  my-awesome-project
                </h2>
              </div>
              <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                Public
              </span>
            </div>

            <div className="mt-6 grid grid-cols-[110px_1fr] gap-4 sm:grid-cols-[145px_1fr]">
              <div className="space-y-3 border-r border-slate-100 pr-3">
                <p className="mb-4 text-xs font-semibold text-slate-400">FILES</p>
                {['src/', 'components/', 'pages/', 'App.jsx', 'README.md'].map((file, index) => (
                  <div
                    key={file}
                    className={`truncate rounded-lg px-2 py-2 text-xs font-medium ${
                      index === 3
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-slate-500'
                    }`}
                  >
                    {file}
                  </div>
                ))}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <FiCode className="text-indigo-700" />
                  <span className="text-xs font-semibold text-slate-700">App.jsx</span>
                </div>

                <div className="mt-5 space-y-4 font-mono text-xs">
                  <p className="text-slate-400">01 <span className="ml-3 text-indigo-700">import</span> React</p>
                  <p className="text-slate-400">02 <span className="ml-3 text-indigo-700">function</span> App() {'{'}</p>
                  <p className="text-slate-400">03 <span className="ml-3 text-slate-700">return</span> (</p>
                  <p className="text-slate-400">04 <span className="ml-3 text-emerald-700">&lt;MainPage /&gt;</span></p>
                  <p className="text-slate-400">05 <span className="ml-3 text-slate-700">)</span></p>
                  <p className="text-slate-400">06 {'}'}</p>
                </div>

                <div className="mt-8 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-700">Project insight</p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Explore files, follow project structure, and understand your code.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-5 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:block">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
                <FiGitBranch />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900">Connected ideas</p>
                <p className="mt-1 text-xs text-slate-500">One project, better clarity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-700">
              What drives us
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Built around the way developers think.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Understanding a project should feel natural. Falqen focuses on
              making repository exploration simple, clear, and useful.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map((item, index) => {
              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-indigo-50 text-xl text-indigo-700 transition group-hover:bg-indigo-700 group-hover:text-white">
                      <Icon />
                    </span>
                    <span className="text-sm font-semibold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutPage