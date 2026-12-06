import { useEffect, useState } from "react";
import { getContent } from "@/utils/storage";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import InvitationVerse from "@/components/InvitationVerse";
import DateRemember from "@/components/DateRemember";
import BrideGroom from "@/components/BrideGroom";
import Rsvp from "@/components/Rsvp";
import Footer from "@/components/Footer";
import Petals from "@/components/Petals";

export default function Invitation() {
  const [c, setC] = useState(() => getContent());

  useEffect(() => {
    const sync = () => setC(getContent());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  return (
    <main className="bg-maroon-deep min-h-screen">
      <Hero c={c} />
      <Marquee c={c} />
      <Petals />
      <InvitationVerse c={c} />
      <DateRemember c={c} />
      <BrideGroom c={c} />
      <Rsvp c={c} />
      <Footer c={c} />
    </main>
  );
}
