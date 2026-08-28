import { useEffect, useState } from "react";
import SectionReveal from "../ui/SectionReveal";
import Divider from "../ui/Divider";

interface CountdownProps {
  targetDateISO: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetISO: string): TimeLeft {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({ targetDateISO }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(targetDateISO));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(targetDateISO)), 1000);
    return () => clearInterval(id);
  }, [targetDateISO]);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="bg-beige/40 px-6 py-20 text-center">
      <SectionReveal className="mx-auto max-w-2xl">
        <p className="text-xs uppercase tracking-[0.4em] text-gold-dark">Counting down to</p>
        <h2 className="mt-3 font-serif text-3xl italic text-ink sm:text-4xl">Our Wedding Day</h2>
        <div className="mt-4 flex justify-center">
          <Divider />
        </div>

        <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-6">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-lg border border-beige-dark/50 bg-cream px-2 py-5 shadow-sm sm:px-4 sm:py-7"
            >
              <div className="font-serif text-3xl text-gold-dark sm:text-4xl">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-soft sm:text-xs">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
