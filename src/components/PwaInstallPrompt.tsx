"use client";

import React, { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIosHint, setIsIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const wasDismissed =
      window.sessionStorage.getItem("hari_pwa_dismissed") === "true";
    if (wasDismissed) return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in window.navigator &&
        (window.navigator as Navigator & { standalone?: boolean }).standalone ===
          true);
    if (isStandalone) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setDismissed(false);
    };
    window.addEventListener("beforeinstallprompt", handler);

    const ua = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    if (isIos) {
      setIsIosHint(true);
      setDismissed(false);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setDismissed(true);
    }
    setDeferredPrompt(null);
  };

  const handleClose = () => {
    setDismissed(true);
    window.sessionStorage.setItem("hari_pwa_dismissed", "true");
  };

  if (dismissed || (!deferredPrompt && !isIosHint)) return null;

  return (
    <div className="fixed top-16 left-3 right-3 z-40 mx-auto max-w-xs rounded-2xl border border-[#C9A050]/45 bg-[#0C0A09]/95 p-3.5 text-[#FAF8F4] shadow-gold md:top-20 md:left-auto md:right-6 md:w-80">
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/hariom-logo-white.png"
            alt="Hari Om Caterers App Icon"
            style={{
              filter:
                "drop-shadow(0 1px 0 rgba(201,160,80,0.7)) drop-shadow(0 3px 6px rgba(0,0,0,0.8))",
            }}
            className="h-10 w-auto shrink-0 object-contain"
          />
          <div>
            <p className="text-xs font-bold text-gold-light">
              Install Hari Om Caterers
            </p>
            {isIosHint && !deferredPrompt ? (
              <p className="text-[10px] text-ivory/75">
                Tap <Share className="inline h-3 w-3 text-saffron" /> then{" "}
                <strong>&ldquo;Add to Home Screen&rdquo;</strong>
              </p>
            ) : (
              <p className="text-[10px] text-ivory/75">
                1-tap Event Menus, Packages &amp; Quotes
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Dismiss Install Prompt"
          className="text-ivory/50 hover:text-ivory"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {deferredPrompt && (
        <button
          type="button"
          onClick={() => void handleInstall()}
          className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-gradient py-2 text-xs font-bold text-obsidian"
        >
          <Download className="h-3.5 w-3.5" />
          Install App Now
        </button>
      )}
    </div>
  );
}
