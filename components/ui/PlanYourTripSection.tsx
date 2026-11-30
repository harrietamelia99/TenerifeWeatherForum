import Link from "next/link";
import { ArrowRight, BedDouble, Plane, CarFront } from "lucide-react";
import { PLAN_YOUR_TRIP_HREF } from "@/lib/siteRoutes";

const items = [
  { icon: <BedDouble size={20} />, title: "Where to stay", text: "Compare the main resorts by weather and what suits you." },
  { icon: <Plane size={20} />, title: "Flights", text: "Compare flights from UK airports." },
  { icon: <CarFront size={20} />, title: "Parking and transfers", text: "Sort airport parking and transfers before you fly." },
];

// "Plan Your Trip" band for the homepage, linking to the travel hub page.
export default function PlanYourTripSection() {
  return (
    <section className="pb-10 sm:pb-14 lg:pb-16" aria-labelledby="plan-trip-heading">
      <div
        className="rounded-3xl overflow-hidden text-white"
        style={{
          background: "linear-gradient(135deg, #429ebd 0%, #0a5478 55%, #053f5c 100%)",
          boxShadow: "0 8px 32px rgba(5,63,92,0.18)",
        }}
      >
        <div className="p-6 sm:p-8 lg:p-10">
          <h2 id="plan-trip-heading" className="text-2xl sm:text-3xl font-bold mb-2">
            Plan Your Trip
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mb-6">
            Tenerife&apos;s weather changes a lot from one coast to another, so where you stay shapes your holiday.
            Everything you need to plan it is in one place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
            {items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl p-4"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.16)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-white/15">
                  {item.icon}
                </div>
                <h3 className="font-bold text-sm sm:text-base mb-1">{item.title}</h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <Link
            href={PLAN_YOUR_TRIP_HREF}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "#ffffff", color: "var(--color-deep)" }}
          >
            Plan Your Trip <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
