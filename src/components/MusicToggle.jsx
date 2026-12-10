import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { getSongInfo } from "@/utils/storage";

export default function MusicToggle() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const { src } = getSongInfo();
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    const gestureEvents = ["pointerdown", "touchstart", "keydown", "scroll"];

    const unmute = () => {
      audio.muted = false;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
      gestureEvents.forEach((e) => window.removeEventListener(e, unmute));
    };
//
    const handleOpenInvitation = () => {
  setIsOpened(true);
  const audio = audioRef.current;
  if (!audio) return;

  audio.muted = false;
  audio.volume = 0.05;
  audio
    .play()
    .then(() => {
      setPlaying(true);
      // Smoothly ramp volume up to 0.4
      let vol = 0.05;
      const timer = setInterval(() => {
        vol = Math.min(0.4, Number((vol + 0.05).toFixed(2)));
        audio.volume = vol;
        if (vol >= 0.4) clearInterval(timer);
      }, 60);
    })
    .catch(() => {
      setPlaying(false);
    });
};//
    

    // Try audible autoplay first; browsers that block it fall back to
    // muted autoplay and unmute on the guest's first interaction.
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => {
        audio.muted = true;
        audio
          .play()
          .then(() => setPlaying(true))
          .catch(() => {});
      });

    gestureEvents.forEach((e) =>
      window.addEventListener(e, unmute, { once: true })
    );

    return () => {
      audio.pause();
      gestureEvents.forEach((e) => window.removeEventListener(e, unmute));
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.muted = false;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-testid="audio-player-toggle"
      aria-label={playing ? "Mute music" : "Play music"}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/80 backdrop-blur px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:bg-maroon-deep transition-colors"
    >
      {playing ? (
        <span className="flex items-end gap-[3px] h-4">
          <span className="eq-bar h-full" style={{ animationDelay: "0s" }} />
          <span
            className="eq-bar h-full"
            style={{ animationDelay: "0.25s" }}
          />
          <span className="eq-bar h-full" style={{ animationDelay: "0.5s" }} />
        </span>
      ) : (
        <VolumeX size={16} className="text-gold-soft" />
      )}
      <span className="text-gold-soft text-xs uppercase tracking-[0.2em] font-semibold">
        {playing ? "Music" : "Muted"}
      </span>
      <Volume2 size={16} className="text-gold-soft" />
    </button>
  );
}
