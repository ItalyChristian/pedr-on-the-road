import { About } from "@/src/features/about";
import { Hero } from "@/src/features/hero";
import { Subscribe } from "@/src/features/subscribe";
import { Footer } from "@/src/layout/components/Footer";
import { Header } from "@/src/layout/components/Header";
import data from "@/src/layout/components/Header/data.json";

export default function Home() {
  return (
    <div>
      <Header links={data.menuAttributes} />
      <main>
        <Hero />
        <Subscribe />
        <About />
        <Footer />
      </main>
    </div>
  );
}
