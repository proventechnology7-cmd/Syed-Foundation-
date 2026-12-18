import * as React from "react";
import { X, MessageCircle } from "lucide-react";
import { SITE, whatsappLink } from "../data/site";
import { feedback } from "../lib/sound";
import { cn } from "../lib/utils";

/**
 * Floating chat widget — WhatsApp icon in brand emerald/gold styling.
 * Shows a proactive greeting bubble after a few seconds; clicking opens
 * a WhatsApp chat with a prefilled message. Dismissal is remembered for
 * the session so it doesn't nag.
 */
const DISMISSED_KEY = "sf-chat-dismissed";


function WhatsAppIcon({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = React.useState(false); // greeting card visible
  const [seen, setSeen] = React.useState(false); // badge cleared
  const [ready, setReady] = React.useState(false); // entrance done

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(DISMISSED_KEY)) {
      setSeen(true);
      setReady(true);
      return;
    }
    const t = window.setTimeout(() => {
      setOpen(true);
      setReady(true);
    }, 3500);
    return () => window.clearTimeout(t);
  }, []);

  const dismiss = React.useCallback(() => {
    setOpen(false);
    setSeen(true);
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const openWhatsApp = React.useCallback(() => {
    feedback("select");
    setSeen(true);
    window.open(
      whatsappLink("Assalam o Alaikum! I want to know more about your online Quran classes."),
      "_blank",
      "noopener,noreferrer"
    );
  }, []);

  const toggle = React.useCallback(() => {
    feedback("tick");
    if (open) {
      dismiss();
    } else {
      setOpen(true);
      setSeen(true);
    }
  }, [open, dismiss]);

  return (
    <div
      className={cn(
        "fixed right-4 z-40 flex flex-col items-end gap-3 lg:right-6",
        // sit above the sticky mobile CTA bar on small screens
        "bottom-24 lg:bottom-6",
        "transition-all duration-700",
        ready ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
      aria-label="Chat with us on WhatsApp"
    >
      {/* Greeting card */}
      <div
        className={cn(
          "w-64 origin-bottom-right rounded-2xl border border-gold-500/60 bg-brand-950/95 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        )}
        role="dialog"
        aria-hidden={!open}
      >
        <button
          onClick={dismiss}
          aria-label="Dismiss chat greeting"
          className="absolute right-2 top-2 rounded-full p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/70 bg-[#25D366] text-white">
            <WhatsAppIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-gold-300">Assalam o Alaikum!</p>
            <p className="flex items-center gap-1 text-[11px] text-emerald-200/90">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Online — replies quickly
            </p>
          </div>
        </div>
        <p className="mt-2.5 text-[13px] leading-relaxed text-white/85">
          Have questions about our courses or class timings? Chat with us right now — we usually reply within minutes.
        </p>
        <button
          onClick={openWhatsApp}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-brand-950 shadow-gold transition hover:bg-gold-400 active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          Chat on WhatsApp
        </button>
      </div>

      {/* Floating avatar button */}
      <button
        onClick={toggle}
        aria-label={open ? "Close chat widget" : "Open chat widget"}
        className="group relative flex h-14 w-14 items-center justify-center overflow-visible rounded-full border-2 border-gold-500 bg-[#25D366] text-white shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 active:scale-95"
      >
<WhatsAppIcon className="h-7 w-7" />
        {!seen && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white shadow">
            1
          </span>
        )}
        <span className="absolute inset-0 rounded-full border-2 border-gold-400/0 transition group-hover:border-gold-400/50" />
      </button>
    </div>
  );
}
