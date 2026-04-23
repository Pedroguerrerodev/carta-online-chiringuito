import { Hero } from "@/components/immersive/hero";
import { Menu } from "@/components/immersive/menu";
import { About } from "@/components/immersive/about";
import { Showcase } from "@/components/immersive/showcase";
import { Marquee } from "@/components/immersive/marquee";
import { CustomCursor } from "@/components/immersive/custom-cursor";
import { FixedChrome } from "@/components/immersive/fixed-chrome";
import { Footer } from "@/components/immersive/footer";
import { JsonLd } from "@/components/immersive/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <CustomCursor />
      <FixedChrome />
      <main className="relative">
        <Hero />
        <Showcase />
        <Marquee />
        <Menu />
        <About />
        <Footer />
      </main>
    </>
  );
}
