"use client";
import { motion, useTransform, MotionValue } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  
  // Section 1: Stays visible longer ("3 scrolls")
  const opacity1 = useTransform(scrollYProgress, [0, 0.3, 0.4, 1], [1, 1, 0, 0]);

  // Section 2: Fades in after Section 1, slides from left
  const opacity2 = useTransform(scrollYProgress, [0, 0.45, 0.55, 0.75, 0.85, 1], [0, 0, 1, 1, 0, 0]);
  const x2 = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [-100, -100, 0, 0]);

  // Section 3: Fades in after Section 2, slides from right
  const opacity3 = useTransform(scrollYProgress, [0, 0.85, 0.9, 0.95, 1], [0, 0, 1, 1, 0]);
  const x3 = useTransform(scrollYProgress, [0, 0.85, 0.9, 1], [100, 100, 0, 0]);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
      <div className="flex flex-col justify-center w-full h-full px-8 md:px-24">
        
        {/* Name Section - Center */}
        <motion.div 
          style={{ opacity: opacity1 }}
          className="absolute inset-0 flex flex-col items-center justify-center p-8"
        >
          <h1 className="text-7xl md:text-9xl font-bold text-center tracking-tighter text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            MOHNISH
          </h1>
          <h3 className="text-xl md:text-2xl text-gray-200 mt-4 md:mt-6 font-light tracking-[0.2em] drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] text-center">
            UI/UX & MOTION DESIGNER
          </h3>
        </motion.div>

        {/* Text 1 - Left Side */}
        <motion.div 
          style={{ opacity: opacity2, x: x2 }}
          className="absolute inset-0 flex flex-col items-start justify-center pl-8 md:pl-32"
        >
          <h2 className="text-4xl md:text-6xl font-light max-w-3xl text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            Crafting adaptive, <br/><span className="font-semibold text-white">user-centered experiences.</span>
          </h2>
        </motion.div>

        {/* Text 2 - Right Side */}
        <motion.div 
          style={{ opacity: opacity3, x: x3 }}
          className="absolute inset-0 flex flex-col items-end justify-center pr-8 md:pr-32"
        >
          <div className="text-right drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            <h2 className="text-4xl md:text-6xl font-light text-white">Bridging visual storytelling</h2>
            <h2 className="text-4xl md:text-6xl font-bold text-white">
              and UI/UX design.
            </h2>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
