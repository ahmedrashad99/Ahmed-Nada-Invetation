import SectionReveal from "../ui/SectionReveal";
import Divider from "../ui/Divider";
import type { VenueDetail } from "../../types/invitation";

interface EventDetailsProps {
  event: VenueDetail;
}

export default function EventDetails({ event }: EventDetailsProps) {
  return (
    <section className="bg-blush/30 px-6 py-20 text-center">
      <SectionReveal className="mx-auto max-w-md">
        <p className="text-xs uppercase tracking-[0.4em] text-gold-dark">Join Us</p>
        <h2 className="mt-3 font-serif text-3xl italic text-ink sm:text-4xl">Event Details</h2>
        <div className="mt-4 flex justify-center">
          <Divider />
        </div>

        <div className="mt-10 flex flex-col items-center rounded-xl border border-beige-dark/40 bg-cream px-6 py-10 shadow-sm">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-gold-dark">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
            <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <p className="mt-4 font-serif text-lg text-ink">{event.date}</p>
          <p className="text-ink-soft">{event.time}</p>
          <p className="mt-4 font-medium text-ink">{event.venueName}</p>
          <p className="mt-1 max-w-xs text-sm text-ink-soft">{event.address}</p>
          {event.mapsUrl && (
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-dark px-5 py-2 text-xs uppercase tracking-[0.2em] text-gold-dark transition hover:bg-gold-dark hover:text-cream"
            >
              Get Directions
            </a>
          )}
        </div>
      </SectionReveal>
    </section>
  );
}
