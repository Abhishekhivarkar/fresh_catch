import { Link } from 'react-router-dom'
import { ChevronDown, MessageCircle } from 'lucide-react'
import HowItWorks from './HowItWorks'

function Hero() {

  const whatsappNumber = '919284857711'

  const message = encodeURIComponent(
    'Hi Fresh Catch Fish Mart, I would like to check today\'s fresh fish availability.'
  )

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#041e30] via-[#082f49] to-[#134e4a] text-white">

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        {/* Left Content */}
        <div className="lg:col-span-7 space-y-5">

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-teal-200 text-xs sm:text-sm">

            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

            Fresh Daily Catch • Zero Preservatives

          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">

            Fresh Fish,{' '}

            <span className="text-teal-300">
              Cleaned & Cut
            </span>

            {' '}Just the Way You Like It.

          </h2>

          <p className="text-sky-100/90 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">

            Browse today's live market rates, pick your preferred cut style, and place your order directly on WhatsApp in seconds. Hygienically cleaned for home cooking.

          </p>

          {/* Cut Styles */}
          <div className="flex flex-wrap gap-2 pt-1">

            {[
              '🔪 Curry Cut',
              '🍳 Fry Slices',
              '🐟 Whole Cleaned',
              '✨ Boneless / Fillet'
            ].map((style) => (

              <span
                key={style}
                className="px-3 py-1.5 rounded-xl bg-white/10 text-white text-xs font-medium border border-white/15"
              >
                {style}
              </span>

            ))}

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">

            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm sm:text-base shadow-lg"
            >

              View Today's Menu & Prices

              <ChevronDown size={17} />

            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/25"
            >

              <MessageCircle size={19} />

              Chat on WhatsApp

            </a>

          </div>

        </div>

        {/* Right Content */}
        <div className="lg:col-span-5">

          <HowItWorks />

        </div>

      </div>

    </section>
  )
}

export default Hero