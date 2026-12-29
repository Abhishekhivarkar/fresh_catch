function AnnouncementBar() {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })

  return (
    <div className="bg-[#041e30] text-sky-100 text-center text-xs sm:text-sm py-2 px-4">

      <span className="font-semibold text-teal-300">
        ● Live Today:
      </span>

      <span className="ml-1">
        Fresh catch rates for {today}
      </span>

      <span>
        {' '}• Same-day hygienic cutting & cleaning available.
      </span>

    </div>
  )
}

export default AnnouncementBar