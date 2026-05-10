"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hasHover?: boolean;
}

export function BentoCard({ children, className, hasHover = true, ...props }: BentoCardProps) {
  return (
    <div
      className={cn(
        "glass-matte flex flex-col justify-center transition-all duration-500",
        hasHover && "group relative overflow-hidden hover:border-white/60 hover:shadow-[0_0_35px_rgba(255,255,255,0.15)] hover:bg-white/[0.04]",
        className
      )}
      {...props}
    >
      {/* Intense Inner Border Glow */}
      {hasHover && (
        <div className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-white/10 shadow-[inset_0_0_25px_rgba(255,255,255,0.1)]" />
      )}
      
      {children}

      {/* Glint Sweep Effect on Scroll (Placed after children to be on top) */}
      <motion.div
        initial={{ x: "-150%", opacity: 0 }}
        whileInView={{ x: "150%", opacity: [0, 1, 0] }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ 
          duration: 2.2, 
          ease: "easeInOut",
          delay: 0.5
        }}
        className="absolute inset-0 w-[40%] skew-x-[-30deg] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none z-30"
      />
    </div>
  );
}
