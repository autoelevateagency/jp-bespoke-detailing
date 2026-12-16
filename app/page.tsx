import type { ReactElement } from "react";

import { Footer } from "@/components/layout/Footer/Footer";
import { Nav } from "@/components/layout/Nav/Nav";
import { Approach } from "@/components/sections/Approach/Approach";
import { Contact } from "@/components/sections/Contact/Contact";
import { Hero } from "@/components/sections/Hero/Hero";
import { MobileCare } from "@/components/sections/MobileCare/MobileCare";
import { Services } from "@/components/sections/Services/Services";
import { Work } from "@/components/sections/Work/Work";

export default function Home(): ReactElement {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Approach />
        <Work />
        <MobileCare />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
