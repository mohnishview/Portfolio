"use client";
import ScrollyCanvas from "./ScrollyCanvas";
import Overlay from "./Overlay";
import { useRef } from "react";
import { useScroll } from "framer-motion";

export default function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative w-full h-[350vh]">
       <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#000000]">
          <ScrollyCanvas scrollYProgress={scrollYProgress} totalFrames={60} />
          <Overlay scrollYProgress={scrollYProgress} />
       </div>
    </div>
  );
}
