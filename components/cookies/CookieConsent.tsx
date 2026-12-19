
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ConsentScripts from "@/components/consent/ConsentScripts";
import {
  FaCheck,
  FaChevronRight,
  FaTimes,
  FaSlidersH,
} from "react-icons/fa";

const STORAGE_KEY = "nordvia-cookie-consent";
const HIDE_SETTINGS_KEY = "nordvia-hide-privacy-settings";

type Consent = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
};

const defaultConsent: Consent = {
  essential: true,
  analytics: false,
  marketing: false,
};

export default function CookieConsent() {
  const pathname = usePathname();

  const [consent, setConsent] = useState<Consent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  const [showPrivacyButton, setShowPrivacyButton] = useState(false);

  // Restore saved consent.
  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const buttonHidden =
          localStorage.getItem(HIDE_SETTINGS_KEY) === "true";

        setShowPrivacyButton(!buttonHidden);

        if (!saved) {
          setShowBanner(true);
          return;
        }

        const parsed: unknown = JSON.parse(saved);

        if (!parsed || typeof parsed !== "object") {
          setShowBanner(true);
          return;
        }

        const preferences = parsed as Record<string, unknown>;

        const restored: Consent = {
          essential: true,
          analytics: preferences.analytics === true,
          marketing: preferences.marketing === true,
        };

        setConsent(restored);
        setAnalyticsEnabled(restored.analytics);
        setMarketingEnabled(restored.marketing);
      } catch {
        setShowBanner(true);
        setShowPrivacyButton(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Allow footer and policy pages to reopen preferences.
  useEffect(() => {
    function openSettings() {
      setAnalyticsEnabled(consent?.analytics ?? false);
      setMarketingEnabled(consent?.marketing ?? false);
      setShowSettings(true);
    }

    window.addEventListener(
      "nordvia:open-cookie-settings",
      openSettings
    );

    return () => {
      window.removeEventListener(
        "nordvia:open-cookie-settings",
        openSettings
      );
    };
  }, [consent]);

  // Close settings using Escape.
  useEffect(() => {
    if (!showSettings) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowSettings(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showSettings]);

  // Save visitor preferences.
  function saveConsent(nextConsent: Consent) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...nextConsent,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Preferences still apply for the current session.
    }

    setConsent(nextConsent);

    window.dispatchEvent(new Event("nordvia:consent-choice"));

    setAnalyticsEnabled(nextConsent.analytics);
    setMarketingEnabled(nextConsent.marketing);

    setShowBanner(false);
    setShowSettings(false);

    try {
      const buttonHidden =
        localStorage.getItem(HIDE_SETTINGS_KEY) === "true";

      setShowPrivacyButton(!buttonHidden);
    } catch {
      setShowPrivacyButton(true);
    }
  }

  // Allow analytics only.
  function allowAnalytics() {
    saveConsent({
      essential: true,
      analytics: true,
      marketing: false,
    });
  }

  // Reject optional cookies.
  function rejectOptional() {
    saveConsent(defaultConsent);
  }

  // Accept all cookies.
  function acceptAll() {
    saveConsent({
      essential: true,
      analytics: true,
      marketing: true,
    });
  }

  // Save customized preferences.
  function savePreferences() {
    saveConsent({
      essential: true,
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
  }

  // Hide floating privacy button.
  function hidePrivacyButton() {
    try {
      localStorage.setItem(HIDE_SETTINGS_KEY, "true");
    } catch {
      // Hide for current session.
    }

    setShowPrivacyButton(false);
  }

  // Open preferences.
  function openPreferences() {
    setAnalyticsEnabled(consent?.analytics ?? false);
    setMarketingEnabled(consent?.marketing ?? false);
    setShowSettings(true);
  }

  // Responsive switch styles.
  const switchClass = (enabled: boolean) =>
    `relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${enabled ? "bg-black" : "bg-neutral-300"
    }`;

  const switchKnobClass = (enabled: boolean) =>
    `absolute top-1 h-4 w-4 rounded-full bg-white transition-all duration-200 ${enabled ? "left-6" : "left-1"
    }`;

  return (
    <>
      <ConsentScripts consent={consent} pathname={pathname} />


      {/* Minimal cookie consent banner */}
      {showBanner && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="
      fixed bottom-3 left-3 z-[9998]
      w-[calc(100%-24px)] max-w-[340px]
      border border-neutral-200
      bg-[#f8f8f8] text-[#333]
      p-3
      shadow-[0_5px_25px_rgba(0,0,0,0.18)]
      sm:bottom-4 sm:left-4
    "
        >
          <p className="mb-3 text-[11px] leading-[1.5]">
            Can we measure how the site is used? Google Analytics and
            Pinterest only load if you say yes.{" "}
            <Link
              href="/privacy-policy"
              className="underline underline-offset-2"
            >
              Privacy policy
            </Link>
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={allowAnalytics}
              className="
          flex min-h-[34px] flex-1 items-center
          justify-center gap-1
          bg-[#111] px-2
          text-[9px] font-bold uppercase
          tracking-[0.08em] text-white
          hover:bg-neutral-700
        "
            >
              <FaCheck size={9} />
              Allow analytics
            </button>

            <button
              type="button"
              onClick={rejectOptional}
              className="
          min-h-[34px] flex-1 border border-[#111]
          bg-transparent px-2
          text-[9px] font-bold uppercase
          tracking-[0.08em] text-[#111]
          hover:bg-[#111] hover:text-white
        "
            >
              No thanks
            </button>
          </div>

          <button
            type="button"
            onClick={openPreferences}
            className="
        mt-2 text-[9px] text-neutral-500
        underline underline-offset-2
        hover:text-black
      "
          >
            Customize preferences
          </button>
        </div>
      )}



      {/* Minimal floating privacy settings button */}
      {!showBanner && consent && showPrivacyButton && (
        <div
          className="
      fixed bottom-3 left-3 z-[9997]
      flex items-center
      border border-neutral-300
      bg-[#f8f8f8] text-[#222]
      shadow-md
      sm:bottom-4 sm:left-4
    "
        >
          <button
            type="button"
            onClick={openPreferences}
            className="
        flex h-8 cursor-pointer
        items-center gap-1.5
        px-2.5
        text-[9px] font-semibold
        uppercase tracking-wide
        transition-colors hover:bg-neutral-200
      "
            aria-label="Open privacy settings"
          >
            <FaSlidersH size={10} />
            Privacy
          </button>

          <button
            type="button"
            onClick={hidePrivacyButton}
            className="
        flex h-8 w-7 cursor-pointer
        items-center justify-center
        border-l border-neutral-300
        text-neutral-500
        transition-colors
        hover:bg-neutral-200 hover:text-black
      "
            aria-label="Hide privacy settings"
            title="Hide privacy settings"
          >
            <FaTimes size={9} />
          </button>
        </div>
      )}


      {/* Cookie preferences modal */}
      {showSettings && (
        <div
          className="
            fixed inset-0 z-[10000]
            flex items-start justify-center
            overflow-y-auto overscroll-contain
            bg-black/65 px-3 py-4
            sm:items-center sm:px-5 sm:py-6
          "
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowSettings(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            className="
              relative my-auto w-full max-w-xl shrink-0
              bg-[#f8f8f8] p-5 text-[#222]
              shadow-2xl sm:p-8 md:p-9
            "
          >
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              aria-label="Close cookie settings"
              className="
                absolute right-4 top-4
                flex h-9 w-9 cursor-pointer
                items-center justify-center
                text-neutral-500 transition-colors
                hover:text-black sm:right-5 sm:top-5
              "
            >
              <FaTimes size={16} />
            </button>

            <p className="mb-3 pr-10 text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-500 sm:text-[10px]">
              NORDVIA EXPORTS / Privacy
            </p>

            <h2
              id="cookie-settings-title"
              className="mb-3 pr-5 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Manage your preferences.
            </h2>

            <p className="mb-6 text-sm leading-6 text-neutral-600 sm:mb-7 sm:leading-7">
              Choose which optional technologies we may use.
              You can change your choices at any time.
            </p>

            {/* Essential storage */}
            <div className="flex items-center justify-between gap-4 border-t border-neutral-200 py-5">
              <div className="min-w-0 flex-1">
                <h3 className="mb-1 text-sm font-semibold">
                  Essential storage
                </h3>

                <p className="text-xs leading-5 text-neutral-500">
                  Required for basic website functionality and
                  remembering your privacy choices.
                </p>
              </div>

              <span className="shrink-0 text-right text-[9px] font-bold uppercase tracking-wider text-neutral-500 sm:text-[10px]">
                Always on
              </span>
            </div>

            {/* Analytics */}
            <div className="flex items-center justify-between gap-4 border-t border-neutral-200 py-5">
              <div className="min-w-0 flex-1">
                <h3 className="mb-1 text-sm font-semibold">
                  Analytics
                </h3>

                <p className="text-xs leading-5 text-neutral-500">
                  Google Analytics helps us understand visits,
                  popular pages and website performance.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-label="Enable analytics"
                aria-checked={analyticsEnabled}
                onClick={() =>
                  setAnalyticsEnabled((previous) => !previous)
                }
                className={switchClass(analyticsEnabled)}
              >
                <span className={switchKnobClass(analyticsEnabled)} />
              </button>
            </div>

            {/* Marketing */}
            <div className="flex items-center justify-between gap-4 border-t border-neutral-200 py-5">
              <div className="min-w-0 flex-1">
                <h3 className="mb-1 text-sm font-semibold">
                  Marketing
                </h3>

                <p className="text-xs leading-5 text-neutral-500">
                  Pinterest tracking helps measure advertising
                  activity and campaign performance.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-label="Enable marketing"
                aria-checked={marketingEnabled}
                onClick={() =>
                  setMarketingEnabled((previous) => !previous)
                }
                className={switchClass(marketingEnabled)}
              >
                <span className={switchKnobClass(marketingEnabled)} />
              </button>
            </div>

            {/* Save and reject buttons */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={rejectOptional}
                className="
                  min-h-[48px] w-full cursor-pointer
                  border border-neutral-300
                  px-4 py-3 text-[10px]
                  font-bold uppercase tracking-[0.12em]
                  transition-colors hover:bg-neutral-200
                  sm:text-[11px]
                "
              >
                Reject optional
              </button>

              <button
                type="button"
                onClick={savePreferences}
                className="
                  flex min-h-[48px] w-full cursor-pointer
                  items-center justify-center gap-2
                  bg-[#111] px-4 py-3
                  text-[10px] font-bold uppercase
                  tracking-[0.12em] text-white
                  transition-colors hover:bg-neutral-700
                  sm:text-[11px]
                "
              >
                Save preferences
                <FaChevronRight size={10} />
              </button>
            </div>

            <button
              type="button"
              onClick={acceptAll}
              className="
                mt-3 flex min-h-[40px] w-full
                cursor-pointer items-center justify-center
                py-2 text-[11px] font-semibold
                text-neutral-600 underline
                underline-offset-4
                transition-colors hover:text-black
              "
            >
              Accept all cookies
            </button>

            {/* Policy links */}
            <p className="mt-4 text-[10px] leading-5 text-neutral-500 sm:mt-5">
              Read our{" "}
              <Link
                href="/privacy-policy"
                className="underline underline-offset-2 hover:text-black"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/cookie-policy"
                className="underline underline-offset-2 hover:text-black"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>
      )}
    </>
  );
}
