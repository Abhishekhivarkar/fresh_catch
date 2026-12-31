
import { motion } from "framer-motion";

function OwnersCarousel() {
  const owners = [
    {
      id: 1,
      image: "/images/owners/owners1.png",
      alt: "Fresh Catch Fish Mart Owners",
    },
  ];

  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-r from-[#031827] via-[#082f49] to-[#115e59] py-4 sm:py-5 md:py-6">

      {/* Background decorative lights */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-48 h-48 bg-teal-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-cyan-400/10 rounded-full blur-3xl" />
      </div>

      {/* Carousel Container */}
      <div className="w-full mx-auto px-3 sm:px-5 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl border border-teal-200/20 shadow-[0_15px_50px_rgba(0,0,0,0.3)]"
        >

          {owners.map((owner) => (
            <div key={owner.id} className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl border border-teal-200/20 shadow-2xl">

              {/* Owners Image */}
             <img
  src={owner.image}
  alt={owner.alt}
  loading="eager"
  fetchPriority="high"
  className="block w-full h-auto object-contain object-center"
/>

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#031827]/80 via-[#031827]/10 to-transparent" />

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <p className="text-white text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight drop-shadow-lg">
                    Fresh Catch Fish Mart
                  </p>

                  <p className="mt-1 text-teal-200 text-xs sm:text-sm md:text-base font-medium">
                    Freshness You Can Trust 🐟
                  </p>
                </motion.div>

              </div>

              {/* Top Right Badge */}
              <div className="absolute top-3 right-3 sm:top-5 sm:right-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 backdrop-blur-md px-2.5 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-semibold text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  OUR TEAM
                </span>
              </div>

            </div>
          ))}

        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-300/50 to-transparent" />

    </section>
  );
}

export default OwnersCarousel;
