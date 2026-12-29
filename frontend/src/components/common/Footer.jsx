function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-8 border-t border-slate-200 text-center text-xs text-slate-500 space-y-1">

      <p className="font-semibold text-slate-700">
        Fresh Catch Fish Mart
      </p>

      <p>
        Fresh Fish • Hygienic Cutting • Instant WhatsApp Ordering
      </p>

      <p>
        © {new Date().getFullYear()} Fresh Catch Fish Mart. All rights reserved.
      </p>

    </footer>
  )
}

export default Footer