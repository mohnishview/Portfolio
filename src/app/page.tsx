import HeroSequence from "@/components/HeroSequence";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full bg-[#000000] min-h-screen text-white relative">
      <HeroSequence />
      <Projects />
      <Footer />
    </main>
  );
}
