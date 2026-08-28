import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Envelope from "./components/Envelope";
import MusicToggle from "./components/MusicToggle";
import Hero from "./components/sections/Hero";
import Countdown from "./components/sections/Countdown";
import InviteMessage from "./components/sections/InviteMessage";
import EventDetails from "./components/sections/EventDetails";
import Gallery from "./components/sections/Gallery";
import Rsvp from "./components/sections/Rsvp";
import Footer from "./components/sections/Footer";
import { invitationConfig } from "./config/invitation";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { sections, music } = invitationConfig;
  const musicEnabled = Boolean(music?.enabled && music.src);

  useEffect(() => {
    document.body.style.overflow = isOpened ? "auto" : "hidden";
  }, [isOpened]);

  const startMusic = () => {
    if (!musicEnabled) return;
    audioRef.current
      ?.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      {musicEnabled && <audio ref={audioRef} src={music!.src} loop preload="auto" />}

      <AnimatePresence>
        {!isOpened && (
          <Envelope
            config={invitationConfig}
            onOpen={() => setIsOpened(true)}
            onOpenStart={startMusic}
          />
        )}
      </AnimatePresence>

      {isOpened && musicEnabled && <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />}

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpened ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <Hero config={invitationConfig} />
        {sections.countdown && <Countdown targetDateISO={invitationConfig.weddingDateISO} />}
        {sections.inviteMessage && <InviteMessage config={invitationConfig} />}
        {sections.eventDetails && <EventDetails event={invitationConfig.event} />}
        {sections.gallery && <Gallery images={invitationConfig.gallery} />}
        {sections.rsvp && invitationConfig.rsvp.enabled && (
          <Rsvp rsvp={invitationConfig.rsvp} coupleFirstName={invitationConfig.coupleNames.partnerOne} />
        )}
        <Footer config={invitationConfig} />
      </motion.main>
    </>
  );
}
