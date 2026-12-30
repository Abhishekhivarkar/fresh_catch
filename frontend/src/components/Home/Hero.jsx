
import { MessageCircle } from "lucide-react";
import HowItWorks from "./HowItWorks";

function Hero() {
  const whatsappNumber = "919284857711";

  const message = encodeURIComponent(
    "Hi Fresh Catch Fish Mart, I would like to check today's fresh fish availability."
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  const cutStyles = [
    "🔪 Curry Cut",
    "🍳 Fry Slices",
    "🐟 Whole Cleaned",
    "✨ Boneless / Fillet",
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#031827] via-[#082f49] to-[#115e59] text-white">

      {/* Animated background lights */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-24 w-96 h-96 bg-teal-400/20 rounded-full blur-[100px] animate-pulse" />

        <div className="absolute top-40 -right-32 w-96 h-96 bg-cyan-400/15 rounded-full blur-[110px] animate-pulse" />

        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-400/10 rounded-full blur-[100px]" />

        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6 animate-[fadeUp_0.8s_ease-out_both]">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-teal-200/20 text-teal-200 text-xs sm:text-sm shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>

            Fresh Daily Catch • Zero Preservatives
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Fresh Fish,{" "}
            <span className="relative inline-block text-teal-300">
              Cleaned & Cut
              <span className="absolute left-0 -bottom-1 w-full h-1 bg-teal-300/40 rounded-full" />
            </span>{" "}
            Just the Way You Like It.
          </h2>

          {/* Description */}
          <p className="text-sky-100/90 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            Browse today's live market rates, pick your preferred cut style, and place your order directly on WhatsApp in seconds. Hygienically cleaned for home cooking.
          </p>

          {/* Cut Styles */}
          <div className="flex flex-wrap gap-2 pt-1">
            {cutStyles.map((style, index) => (
              <span
                key={style}
                style={{ animationDelay: `${index * 100}ms` }}
                className="animate-[fadeUp_0.6s_ease-out_both] px-4 py-2 rounded-xl bg-white/[0.08] backdrop-blur-md text-white text-xs sm:text-sm font-medium border border-white/15 hover:bg-teal-400/20 hover:border-teal-300/50 hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                {style}
              </span>
            ))}
          </div>

          {/* WhatsApp Button */}
          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-white/10 hover:bg-emerald-500 text-white font-semibold text-sm sm:text-base border border-white/25 hover:border-emerald-400 shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle
                size={21}
                className="group-hover:scale-110 transition-transform"
              />

              Chat on WhatsApp

              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            </a>
          </div>

          {/* Small trust indicators */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-teal-100/80">
            <span>✓ Fresh Daily Catch</span>
            <span>✓ Hygienic Cleaning</span>
            <span>✓ Easy WhatsApp Ordering</span>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-5 animate-[fadeUp_1s_ease-out_both]">
          <div className="relative">

            {/* Decorative glow */}
            <div className="absolute -inset-3 bg-teal-400/10 blur-2xl rounded-3xl" />

            <div className="relative hover:-translate-y-1 transition-transform duration-500">
              <HowItWorks />
            </div>

            {/* Floating decorative badge */}
            <div className="absolute -top-5 -right-2 sm:-right-5 bg-white text-[#082f49] rounded-2xl px-4 py-3 shadow-xl animate-bounce [animation-duration:3s]">
              <p className="text-xs font-semibold text-teal-600">
                FRESH & CLEAN
              </p>
              <p className="font-extrabold text-sm">
                Made for You 🐟
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom transition */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-300/50 to-transparent" />

      {/* Animation keyframes */}
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </section>
  );
}

export default Hero;
