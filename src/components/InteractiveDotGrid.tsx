"use client";

import { useEffect, useState } from "react";

export function InteractiveDotGrid() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[-1] h-full w-full overflow-hidden">
      {/* Subtle Base Dotted Background */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--outline-variant)_1.5px,transparent_1.5px)] bg-[size:32px_32px] opacity-40 dark:opacity-30" 
      />
      
      {/* Interactive Spotlight Cursor Overlay */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--primary)_1.5px,transparent_1.5px)] bg-[size:32px_32px] opacity-80 transition-opacity duration-300 ease-out"
        style={{
          WebkitMaskImage: `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
          maskImage: `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
        }}
      />
      
      {/* Top and Bottom Fades to blend smoothly into the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50" />
    </div>
  );
}
