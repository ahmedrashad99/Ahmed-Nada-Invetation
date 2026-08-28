import Divider from "../ui/Divider";
import type { InvitationConfig } from "../../types/invitation";

interface FooterProps {
  config: InvitationConfig;
}

export default function Footer({ config }: FooterProps) {
  return (
    <footer className="bg-ink px-6 py-14 text-center text-cream/80">
      <p className="font-script text-3xl text-cream">{config.coupleNames.monogram}</p>
      <div className="mt-4 flex justify-center text-cream/50">
        <Divider />
      </div>
      <p className="mt-4 text-sm">{config.footerNote}</p>
    </footer>
  );
}
