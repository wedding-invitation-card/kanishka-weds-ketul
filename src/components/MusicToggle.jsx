import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import { getSongInfo } from "@/utils/storage";

export default function MusicToggle() {
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    const { src } = getSongInfo();
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.4;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      audio.pause();
      audio.src = "";
    };
  }, []);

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
        if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = setInterval(() => {
          vol = Math.min(0.4, Number((vol + 0.05).toFixed(2)));
          audio.volume = vol;
          if (vol >= 0.4) {
            clearInterval(fadeTimerRef.current);
            fadeTimerRef.current = null;
          }
        }, 60);
      })
      .catch(() => {
        setPlaying(false);
      });
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      if (fadeTimerRef.current) {
        clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      audio.pause();
      setPlaying(false);
    } else {
      audio.muted = false;
      audio.volume = 0.4;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <>
      {!isOpened && (
        <div
          onClick={handleOpenInvitation}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-maroon-deep/95 backdrop-blur-md text-center px-6 cursor-pointer"
        >
          <p className="text-gold-soft/80 text-xs uppercase tracking-[0.25em] mb-3">
            Wedding Invitation
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-gold-soft mb-6">
            Kanishka &amp; Ketul
          </h2>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenInvitation();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-maroon-deep px-6 py-3 text-gold-soft text-xs uppercase tracking-[0.2em] font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-gold transition-colors"
          >
            <Sparkles size={16} className="text-gold-soft" />
            Tap to Open Invitation
          </button>
        </div>
      )}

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
            <span
              className="eq-bar h-full"
              style={{ animationDelay: "0.5s" }}
            />
          </span>
        ) : (
          <VolumeX size={16} className="text-gold-soft" />
        )}
        <span className="text-gold-soft text-xs uppercase tracking-[0.2em] font-semibold">
          {playing ? "Music" : "Muted"}
        </span>
        <Volume2 size={16} className="text-gold-soft" />
      </button>
    </>
  );
}
