import {
  FiGitBranch,
  FiCode,
  FiMessageCircle,
  FiArrowUpRight,
} from 'react-icons/fi'

import { features } from '../data/content'

const icons = [FiGitBranch, FiCode, FiMessageCircle]

function Card({ item, index }) {
  const Icon = icons[index % icons.length]

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/60 sm:p-7"
    >
      {/* Top accent */}
      <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-indigo-600 transition-transform duration-300 group-hover:scale-x-100" />

      {/* Icon and number */}
      <div className="flex items-center justify-between">
        <div className="grid size-12 place-items-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-700 transition-all duration-300 group-hover:bg-indigo-700 group-hover:text-white">
          <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
        </div>

        <span className="font-mono text-xs font-medium text-slate-300 transition-colors group-hover:text-indigo-600">
          0{index + 1}
        </span>
      </div>

      {/* Content */}
      <div className="mt-7 flex flex-1 flex-col">
        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          {item.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
          {item.description}
        </p>
      </div>

      {/* Bottom indicator */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-400 transition-colors group-hover:text-indigo-700">
          Explore feature
        </span>

        <span className="grid size-8 place-items-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white">
          <FiArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}

export function FeatureCards() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((item, index) => (
        <Card item={item} index={index} key={item.title} />
      ))}
    </div>
  )
}