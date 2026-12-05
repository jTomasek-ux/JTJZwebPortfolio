import { Beliefs } from "@/components/Beliefs";
import { CollaborateStrip } from "@/components/CollaborateStrip";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Beliefs />
      <FeaturedWork />
      <Services />
      <CollaborateStrip />
    </main>
  );
}
