import { useState, type FormEvent } from "react";
import SectionReveal from "../ui/SectionReveal";
import Divider from "../ui/Divider";
import type { RsvpConfig } from "../../types/invitation";

interface RsvpProps {
  rsvp: RsvpConfig;
  coupleFirstName: string;
}

type Attending = "yes" | "no";
type DeliveryMethod = "mailto" | "whatsapp";

export default function Rsvp({ rsvp, coupleFirstName }: RsvpProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attending, setAttending] = useState<Attending>("yes");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const buildMessage = () =>
    `RSVP from ${name}\nAttending: ${attending === "yes" ? "Yes" : "No"}\nGuests: ${guests}\nMessage: ${message || "-"}`;

  const send = (method: DeliveryMethod) => {
    if (method === "mailto" && rsvp.mailtoAddress) {
      const subject = encodeURIComponent(`RSVP from ${name}`);
      const body = encodeURIComponent(`${buildMessage()}\nEmail: ${email}`);
      window.location.href = `mailto:${rsvp.mailtoAddress}?subject=${subject}&body=${body}`;
    }

    if (method === "whatsapp" && rsvp.whatsappNumber) {
      const digits = rsvp.whatsappNumber.replace(/\D/g, "");
      const text = encodeURIComponent(buildMessage());
      window.open(`https://wa.me/${digits}?text=${text}`, "_blank", "noopener,noreferrer");
    }

    setStatus("sent");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const method: RsvpConfig["submitMethod"] = (submitter?.value as DeliveryMethod | undefined) ?? rsvp.submitMethod;
    send(method === "both" ? "mailto" : method);
  };

  if (status === "sent") {
    return (
      <section className="bg-beige/40 px-6 py-20 text-center">
        <SectionReveal className="mx-auto max-w-md">
          <h2 className="font-script text-4xl text-gold-dark">Thank You!</h2>
          <p className="mt-4 text-ink-soft">
            Your response is on its way. We can&apos;t wait to celebrate with you.
          </p>
        </SectionReveal>
      </section>
    );
  }

  return (
    <section className="bg-beige/40 px-6 py-20 text-center">
      <SectionReveal className="mx-auto max-w-xl">
        <p className="text-xs uppercase tracking-[0.4em] text-gold-dark">Kindly Respond</p>
        <h2 className="mt-3 font-serif text-3xl italic text-ink sm:text-4xl">RSVP</h2>
        <div className="mt-4 flex justify-center">
          <Divider />
        </div>
        {rsvp.rsvpByDate && (
          <p className="mt-4 text-sm text-ink-soft">
            Please respond by {rsvp.rsvpByDate}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5 text-left">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-[0.15em] text-ink-soft">Full Name</span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-md border border-beige-dark/60 bg-cream px-4 py-2.5 text-ink outline-none focus:border-gold"
              placeholder="Your name"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-[0.15em] text-ink-soft">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-md border border-beige-dark/60 bg-cream px-4 py-2.5 text-ink outline-none focus:border-gold"
              placeholder="you@email.com"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-[0.15em] text-ink-soft">
              Will you be attending?
            </span>
            <div className="flex gap-3">
              {(["yes", "no"] as Attending[]).map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => setAttending(option)}
                  className={`flex-1 rounded-full border px-4 py-2 text-sm transition ${
                    attending === option
                      ? "border-gold-dark bg-gold-dark text-cream"
                      : "border-beige-dark/60 text-ink-soft hover:border-gold"
                  }`}
                >
                  {option === "yes" ? `Joyfully Accept` : `Regretfully Decline`}
                </button>
              ))}
            </div>
          </div>

          {attending === "yes" && (
            <label className="flex flex-col gap-1.5">
              <span className="text-xs uppercase tracking-[0.15em] text-ink-soft">
                Number of Guests
              </span>
              <input
                type="number"
                min={1}
                max={10}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="rounded-md border border-beige-dark/60 bg-cream px-4 py-2.5 text-ink outline-none focus:border-gold"
              />
            </label>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-[0.15em] text-ink-soft">
              Message for {coupleFirstName}
            </span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="rounded-md border border-beige-dark/60 bg-cream px-4 py-2.5 text-ink outline-none focus:border-gold"
              placeholder="Leave a wish for the couple..."
            />
          </label>

          {rsvp.submitMethod === "both" ? (
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                value="mailto"
                className="flex-1 rounded-full bg-gold-dark px-6 py-3 text-sm uppercase tracking-[0.2em] text-cream transition hover:bg-gold"
              >
                Send via Email
              </button>
              <button
                type="submit"
                value="whatsapp"
                className="flex-1 rounded-full border border-gold-dark px-6 py-3 text-sm uppercase tracking-[0.2em] text-gold-dark transition hover:bg-gold-dark hover:text-cream"
              >
                Send via WhatsApp
              </button>
            </div>
          ) : (
            <button
              type="submit"
              className="mt-2 rounded-full bg-gold-dark px-6 py-3 text-sm uppercase tracking-[0.25em] text-cream transition hover:bg-gold"
            >
              {rsvp.submitMethod === "whatsapp" ? "Send via WhatsApp" : "Send RSVP"}
            </button>
          )}
        </form>
      </SectionReveal>
    </section>
  );
}
