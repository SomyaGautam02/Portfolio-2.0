"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

const DOCK_ITEMS = [
  { id: "hero", label: "Home", icon: Icons.activity },
  { id: "arsenal", label: "Arsenal", icon: Icons.layers },
  { id: "experience", label: "Experience", icon: Icons.briefcase },
  { id: "projects", label: "Projects", icon: Icons.monitor },
  { id: "interests", label: "Interests", icon: Icons.heart },
  { id: "contact", label: "Contact", icon: Icons.send },
];

export function Dock() {
  const mouseX = useMotionValue(Infinity);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setIsCollapsed(false);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 pointer-events-none">
      <div className="flex flex-col items-center gap-4 pointer-events-auto">
        <AnimatePresence>
          {(!isMobile || !isCollapsed) && (
            <motion.div
              initial={isMobile ? { y: 20, opacity: 0, scale: 0.8 } : { y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={isMobile ? { y: 20, opacity: 0, scale: 0.8 } : { y: 100, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="px-2 py-2 md:px-4 md:py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl flex items-center md:items-end gap-1.5 md:gap-4 max-w-[95vw]"
              onMouseMove={(e) => mouseX.set(e.pageX)}
              onMouseLeave={() => mouseX.set(Infinity)}
            >
              {DOCK_ITEMS.map((item) => (
                <DockIcon key={item.id} mouseX={mouseX} item={item} isMobile={isMobile} onAction={() => isMobile && setIsCollapsed(true)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {isMobile && (
          <motion.button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl flex items-center justify-center text-white/70 shadow-lg active:scale-90 transition-transform"
            whileHover={{ scale: 1.1 }}
          >
            {isCollapsed ? <Icons.menu className="w-5 h-5" /> : <Icons.x className="w-5 h-5" />}
          </motion.button>
        )}
      </div>
    </div>
  );
}

function DockIcon({ mouseX, item, isMobile, onAction }: { mouseX: any; item: typeof DOCK_ITEMS[0]; isMobile: boolean; onAction?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  const distanceOrigin = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distanceOrigin, [-150, 0, 150], [isMobile ? 32 : 35, isMobile ? 45 : 60, isMobile ? 32 : 35]);
  const widthDesktop = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  const scrollToSection = () => {
    const element = document.getElementById(item.id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      if (onAction) onAction();
    }
  };

  return (
    <motion.div
      ref={ref}
      style={{ width: widthDesktop }}
      onClick={scrollToSection}
      className="aspect-square rounded-lg md:rounded-xl bg-white/10 border border-white/20 flex items-center justify-center cursor-pointer group relative hover:bg-white/20 transition-colors flex-shrink-0"
    >
      <item.icon className="w-3.5 h-3.5 md:w-5 md:h-5 text-white/70 group-hover:text-white transition-colors" />
      
      {/* Tooltip - Hidden on mobile */}
      {!isMobile && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-md text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest whitespace-nowrap">
          {item.label}
        </div>
      )}
    </motion.div>
  );
}
