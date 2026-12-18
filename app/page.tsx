import { About } from "@/src/features/about";
import { FamilyMember } from "@/src/features/family-member";
import { Gallery } from "@/src/features/gallery";
import { Hero } from "@/src/features/hero";
import { Subscribe } from "@/src/features/subscribe";
import { UpcomingEvents } from "@/src/features/upcoming-events";
import { Footer } from "@/src/layout/components/Footer";
import { Header } from "@/src/layout/components/Header";

export default function Home() {
  return (
    <>
      <Header isMain={true} />
      <main>
        <Hero />
        <UpcomingEvents />
        <Subscribe />
        <About />
        <FamilyMember />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
