import { FiPlus } from 'react-icons/fi'
import SectionLabel from './SectionLabel'

const questions = [
  {
    question: 'What is Falqen?',
    answer: 'Falqen is a workspace for understanding your software projects, from the repositories you connect to the decisions you want to explain.',
  },
  {
    question: 'What can I do with it?',
    answer: 'Explore your codebase, ask questions about your code, and use your projects to prepare for technical interviews.',
  },
  {
    question: 'How do I get started?',
    answer: 'Create an account, then connect a GitHub repository to start exploring your work.',
  },
  {
    question: 'Can I use Falqen to prepare for interviews?',
    answer: 'Yes. Use the projects you know to practice talking through your code and the choices you made.',
  },
]

function FAQSection() {
  return (
    <section className="bg-soft px-6 py-24 max-sm:px-[18px] max-sm:py-16" id="faq">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[.8fr_1.2fr] gap-20 max-lg:gap-12 max-md:grid-cols-1 max-md:gap-8">
        <div>
          <SectionLabel number="04">Good questions</SectionLabel>
          <h2 className="mt-6 font-display text-[clamp(40px,5vw,60px)] font-semibold leading-[1.06] tracking-[-.07em]">
            A few things
            <br />
            worth knowing.
          </h2>
          <p className="mt-5 max-w-[360px] text-base leading-7 text-muted">
            If you’re wondering how Falqen fits into your workflow, start here.
          </p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {questions.map(({ question, answer }) => (
            <details className="group py-5" key={question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-1 font-display text-base font-semibold tracking-[-.025em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent max-sm:text-sm">
                {question}
                <FiPlus className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-[620px] pb-2 pr-10 pt-3 text-sm leading-7 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
