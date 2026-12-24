function FalconLogo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2 text-ink" aria-label="Falqen">
      <svg className="size-9 shrink-0" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M52.8 10.2c-9.3 1.2-16.2 5.2-21.2 11.8-4.9 6.4-7.1 14.3-10.8 21.1-2.7 5-6.7 8.4-11.6 10.2 8.4.6 15.6-1.5 20.9-6.4 4.1-3.8 6.6-8.8 8.8-13.8 3.5-1.1 7.1-3.2 10.4-6.4 2.5-2.4 4.2-5.1 5-8.1-4.2 2.2-8.2 3.5-12.1 4.1 4.2-3.8 8.2-7.9 10.6-12.5Z" fill="currentColor" />
        <path d="M48.4 14.7c-6.2 1.4-10.8 4.3-14.2 8.5 5.1-.8 10.2-2.3 14.2-4.5-1.1 3.8-3.4 7.1-6.8 9.8 4.6-1.7 8.4-4.5 11.2-8.4l3.4-6.1-7.8.7Z" fill="var(--color-page)" />
        <path d="M39.4 30.8c3.1-.7 6.2-2.2 9-4.4-1.1 4.2-3.6 8-7.6 11.1l-6.1 4.6 4.7-11.3Z" fill="currentColor" fillOpacity=".45" />
        <circle cx="43.8" cy="17.3" r="1.2" fill="var(--color-page)" />
        <path d="m52.8 15.4 5.2 2.8-6.6 2.1" fill="currentColor" />
      </svg>
      {!compact && <span className="font-display text-xl font-extrabold tracking-[-.06em]">falqen</span>}
    </span>
  )
}

export default FalconLogo
