import { FiCode, FiFileText, FiGitBranch, FiLayers } from 'react-icons/fi'

const areas = [
  { icon: FiLayers, name: 'UI', detail: 'React' },
  { icon: FiFileText, name: 'Pages', detail: 'Home' },
  { icon: FiCode, name: 'Styles', detail: 'Theme' },
]

function AuthCanvas() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-indigo-50 p-5 sm:p-7 lg:flex lg:min-h-[500px] lg:flex-col lg:justify-center lg:p-9">
      <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-indigo-100/40 blur-3xl" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-700">Falqen workspace</p>
        <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          Get to know your code.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
          Follow the files, pages, and components that make your project yours.
        </p>
      </div>

      <div className="relative mt-7 rounded-2xl border border-slate-200 bg-white/70 p-3 sm:p-4">
        <svg className="pointer-events-none absolute inset-0 size-full text-indigo-600/40" viewBox="0 0 480 190" preserveAspectRatio="none" aria-hidden="true">
          <path d="M240 57C190 83 105 93 75 132M240 57v75m0-75c50 26 135 36 165 75" fill="none" stroke="currentColor" strokeDasharray="4 6" />
        </svg>
        <div className="relative z-10 mx-auto flex w-fit items-center gap-3 rounded-xl border border-indigo-100 bg-white px-4 py-2.5 shadow-sm">
          <span className="grid size-9 place-items-center rounded-lg bg-indigo-50 text-indigo-700">
            <FiGitBranch aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">Your project</p>
            <p className="text-[10px] text-slate-600">One clear view</p>
          </div>
        </div>
        <div className="relative z-10 mt-8 grid grid-cols-3 gap-2 sm:gap-3">
          {areas.map(({ icon: Icon, name, detail }) => (
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 text-center sm:p-3" key={name}>
              <span className="mx-auto grid size-8 place-items-center rounded-lg bg-indigo-50 text-indigo-700">
                <Icon aria-hidden="true" />
              </span>
              <p className="mt-2 truncate text-xs font-semibold text-slate-800">{name}</p>
              <p className="truncate text-[10px] text-slate-600">{detail}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="relative mt-5 text-xs text-slate-600">Made for developers who build.</p>
    </section>
  )
}

export default AuthCanvas
