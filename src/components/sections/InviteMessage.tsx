import SectionReveal from "../ui/SectionReveal";
import Divider from "../ui/Divider";
import type { InvitationConfig } from "../../types/invitation";

interface InviteMessageProps {
  config: InvitationConfig;
}

export default function InviteMessage({ config }: InviteMessageProps) {
  return (
    <section className="px-6 py-20 text-center">
      <SectionReveal className="mx-auto max-w-xl">
        <Divider />
        <h2 className="mt-6 font-script text-4xl text-gold-dark">With Joyful Hearts</h2>
        <p className="mt-6 font-serif text-xl italic leading-relaxed text-ink-soft">
          &ldquo;{config.inviteMessage}&rdquo;
        </p>
        <p className="mt-6 font-serif text-lg text-ink">
          {config.coupleNames.partnerOne} &amp; {config.coupleNames.partnerTwo}
        </p>
      </SectionReveal>
    </section>
  );
}
