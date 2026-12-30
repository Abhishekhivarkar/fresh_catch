
import { useEffect, useState } from "react";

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
    <footer className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-8 border-t border-slate-200 text-center text-xs text-slate-500 space-y-1">

      <p className="font-semibold text-slate-700">
        {settings.shopName}
      </p>

      <p>
        {settings.tagline}
      </p>

      <p>
        {settings.location}
      </p>

      <p>
        © {new Date().getFullYear()} {settings.shopName}. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;
