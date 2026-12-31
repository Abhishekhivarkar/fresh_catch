import { useEffect, useState } from "react";
import { Fish, MapPin, Phone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { getSettings } from "../../services/settingsService";
import defaultSettings from "../../data/defaultSettings";

function Footer() {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (error) {
        console.error("Footer settings fetch failed:", error);
      }
    };

    fetchSettings();
  }, []);

  return (
    <footer className="relative mt-10 overflow-hidden bg-gradient-to-br from-[#031827] via-[#082f49] to-[#115e59] text-white">

      {/* Animated glow orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-16 w-72 h-72 bg-teal-400/20 rounded-full blur-[90px]"
        />
        <motion.div
          animate={{ scale: [1, 1.25, 1], x: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-20 -right-16 w-72 h-72 bg-cyan-400/15 rounded-full blur-[90px]"
        />
      </div>

      {/* Shimmering top border */}
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-[linear-gradient(90deg,transparent,#2dd4bf,transparent,#22d3ee,transparent)] bg-[length:200%_100%]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10">

        {/* Top: brand row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/30">
            <motion.span
              animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.2, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute inset-0 rounded-2xl bg-teal-300/40 blur-md"
            />
            <Fish size={26} className="relative z-10 text-white" />
          </div>

          <h3 className="text-xl font-extrabold tracking-tight">
            {settings.shopName}
          </h3>

          <p className="text-sm text-teal-100/90 flex items-center gap-1.5">
            <Sparkles size={14} className="text-amber-300" />
            {settings.tagline}
          </p>
        </motion.div>

        {/* Divider */}
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-teal-300/40 to-transparent" />

        {/* Middle: info chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-teal-100">
            <MapPin size={15} className="text-teal-300" />
            {settings.location}
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-teal-100">
            <Phone size={15} className="text-teal-300" />
            Fresh Daily Catch
          </div>
        </motion.div>

        {/* Bottom: copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-6 text-center text-xs text-teal-100/70"
        >
          © {new Date().getFullYear()} {settings.shopName}. All rights reserved.
        </motion.p>

      </div>
    </footer>
  );
}

export default Footer;