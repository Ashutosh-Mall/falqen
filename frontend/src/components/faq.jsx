import { FiPlus, FiHelpCircle } from 'react-icons/fi'
import { questions } from '../data/content'

function FAQ() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">

      <div className="mx-auto grid w-[min(1120px,calc(100%-40px))] gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">

        {/* Left content */}
        <div className="md:sticky md:top-24 md:self-start">

          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700">
            <FiHelpCircle size={14} />
            FREQUENTLY ASKED QUESTIONS
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            A few things
            <br />
            worth <span className="text-indigo-700">knowing.</span>
          </h2>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600 sm:text-base">
            Everything you need to know about exploring your
            repositories and getting started with Falqen.
          </p>

          <p className="mt-8 text-sm text-slate-500">
            Still have questions?
            <span className="ml-1 font-semibold text-indigo-700">
              We're here to help.
            </span>
          </p>

        </div>

        {/* Right accordion */}
        <div className="divide-y divide-slate-200 border-y border-slate-200">

          {questions.map(({ question, answer }, index) => (
            <details
              className="group py-5"
              key={question}
            >

              <summary className="flex cursor-pointer list-none items-center justify-between gap-5">

                <div className="flex items-start gap-4">

                  <span className="mt-0.5 font-mono text-xs text-slate-400">
                    0{index + 1}
                  </span>

                  <h3 className="text-sm font-semibold leading-6 text-slate-900 transition-colors group-hover:text-indigo-700 sm:text-base">
                    {question}
                  </h3>

                </div>

                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-indigo-700 transition-all duration-300 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-open:rotate-45 group-open:border-indigo-200 group-open:bg-indigo-50">
                  <FiPlus size={16} />
                </span>

              </summary>

              <div className="grid grid-rows-[0fr] transition-all duration-300 group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="pb-1 pl-8 pt-4 text-sm leading-7 text-slate-600 sm:pl-10">
                    {answer}
                  </p>
                </div>
              </div>

            </details>
          ))}

        </div>

      </div>

    </section>
  )
}

export default FAQ