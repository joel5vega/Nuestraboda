import { invitation } from "../config/invitation.config";
import { useState, useRef } from "react";
import { colors }        from "../styles/theme";
import { SplashScreen }  from "./components/SplashScreen";
import { Navbar }        from "./components/Navbar";
import { HeroSection }   from "./components/HeroSection";
import { CountdownTimer } from "./components/CountdownTimer";
import { OurStory }      from "./components/OurStory";
import { EventDetails }  from "./components/EventDetails";
import { Schedule }      from "./components/Schedule";
import { Gallery }       from "./components/Gallery";
import { RSVPForm }      from "./components/RSVPForm";
import { Footer }        from "./components/Footer";
import { MusicPlayer, MusicPlayerHandle  }   from "./components/MusicPlayer";
import { PetalCanvas }   from "./components/PetalCanvas";
import { RusticDivider } from "./components/RusticDivider"; 
import { GiftSection } from "./components/GiftSection";
import { WatercolorBackground } from "./components/WatercolorBackground";
import { DressCode } from "./components/DressCode";
const WEDDING_DATE = new Date(invitation.date.iso);

function hasWeddingPassed(): boolean {
  return Date.now() >= WEDDING_DATE.getTime();
}

// Transición foto → fondo: degradado hacia el color base (sin cortes duros)
const HeroFade = () => (
  <div style={{
    position: "absolute", left: 0, right: 0, bottom: -1, height: "120px", zIndex: 2,
    background: `linear-gradient(to bottom, transparent, ${colors.bgLight})`,
  }} />
);

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const musicRef = useRef<MusicPlayerHandle>(null);
  
  const weddingPassed = invitation.date.hideRsvpAfterEvent && hasWeddingPassed();

  return (
    <div style={{ fontFamily: "'Lato', sans-serif" }}>
      <SplashScreen onComplete={() => setSplashDone(true)} onEnter={() => musicRef.current?.play()}/>
      <PetalCanvas active={splashDone} fixed zIndex={50} />

      <div style={{
        position:      "relative",
        zIndex:        1,
        opacity:       splashDone ? 1 : 0,
        transition:    "opacity 0.8s ease",
        pointerEvents: splashDone ? "all" : "none",
      }}>
        <Navbar />

        {/* ── Hero ─── imagen → siguiente: bgDark */}
        <section id="hero" style={{ position: "relative" ,overflow: "hidden"}} >
          <HeroSection animate={splashDone} />
          <HeroFade /></section>

        {/* ── Zona con fondo que se desplaza con la página ── */}
        <div style={{ position: "relative" }}>
        <WatercolorBackground />

        {/* ── Countdown ─── bgDark → siguiente: bgLight */}
        <section id="countdown" style={{ position: "relative", zIndex: 1 }}>
          <CountdownTimer /></section>

        {/* ── Event ─── bgLight → siguiente: bgDark */}
        <section id="event" style={{ position: "relative", zIndex: 1 }}>
          <EventDetails /></section>

        {/* ── Schedule ─── bgDark → siguiente: bgLight */}
        <section id="schedule" style={{ position: "relative", zIndex: 1 }}>
          <Schedule />
        </section>
                {/* ── Gallery ─── bgLight → siguiente: bgDark */}
{!weddingPassed && (

        <section id="gallery" style={{ position: "relative", zIndex: 1 }}>
          <Gallery /></section>
)}

        {/* ── RSVP ─── Se oculta después de la boda */}
        {!weddingPassed && (
          <section id="rsvp" style={{ position: "relative", zIndex: 1 }}>
            <RSVPForm />
                    {/* ── Código de vestimenta ── */}
        <section id="dresscode" style={{ position: "relative", zIndex: 1 }}>
          <DressCode />
        </section>
            <GiftSection />
          </section>
        )}

        {/* ── Footer ─── bgDark (sin wave, es el final) */}
        <section id="footer" style={{ position: "relative", zIndex: 1, overflow: "hidden" }}>
          <Footer />
        </section>
        </div>
        <MusicPlayer ref={musicRef} />
      </div>
    </div>
  );
}