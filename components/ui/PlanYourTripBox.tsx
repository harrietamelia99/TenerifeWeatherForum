"use client";

import Link from "next/link";
import { Plane, ArrowRight } from "lucide-react";
import { PLAN_YOUR_TRIP_HREF } from "@/lib/siteRoutes";

interface Props {
  // "dark" sits on the dark forecast pop-up, "light" on normal page backgrounds.
  variant?: "dark" | "light";
  // Lets the forecast pop-up close itself when the link is used.
  onNavigate?: () => void;
}

// A small "Planning a trip?" box shown under the daily forecast.
export default function PlanYourTripBox({ variant = "light", onNavigate }: Props) {
  const dark = variant === "dark";

  return (
    <Link
      href={PLAN_YOUR_TRIP_HREF}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: dark ? "rgba(255,255,255,0.08)" : "var(--color-bg)",
        border: dark ? "1px solid rgba(255,255,255,0.15)" : "1px solid var(--color-border)",
      }}
    >
      <span
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
        style={{ background: "linear-gradient(135deg, #429ebd, #053f5c)" }}
      >
        <Plane size={18} aria-hidden="true" />
      </span>
      <span className="flex-1 min-w-0">
        <span
          className="block text-sm font-bold leading-tight"
          style={{ color: dark ? "#ffffff" : "var(--color-deep)" }}
        >
          Planning a trip?
        </span>
        <span
          className="block text-xs leading-snug mt-0.5"
          style={{ color: dark ? "rgba(255,255,255,0.65)" : "var(--color-text-muted)" }}
        >
          Compare where to stay, flights, parking and transfers.
        </span>
      </span>
      <span
        className="inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap"
        style={{ color: dark ? "#f7ad19" : "var(--color-mid)" }}
      >
        Plan Your Trip <ArrowRight size={12} aria-hidden="true" />
      </span>
    </Link>
  );
}
