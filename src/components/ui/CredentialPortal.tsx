"use client";

import { motion } from "framer-motion";
import { Icons } from "@/components/icons";

export default function CredentialPortal() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto mt-12 z-20 relative">
      {/* Card 1: CV */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-10, 10, -10] }}
        transition={{
          repeat: Infinity,
          type: "spring",
          stiffness: 100,
          damping: 10,
        }}
        className="liquid-glass frosted-iridescence group relative overflow-hidden rounded-2xl bg-white/5 p-6 backdrop-blur-3xl flex flex-col justify-between h-48 hover:border-white/20 transition-all duration-300"
      >
        {/* Background preview blur effect */}
        <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 filter blur-xl group-hover:blur-md transition-all duration-700 bg-gradient-to-br from-white/20 to-transparent" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-3">
            <Icons.fileText className="w-8 h-8 text-[#e5e5e7]" />
            <h3 className="text-xl font-semibold text-[#e5e5e7] tracking-tight">Curriculum Vitae</h3>
          </div>
          
          <div className="mt-auto">
            <button className="flex items-center justify-center w-full py-2.5 px-4 bg-white/10 hover:bg-white/20 text-[#e5e5e7] rounded-lg border border-white/10 backdrop-blur-sm transition-all text-sm font-medium">
              Download CV
            </button>
          </div>
        </div>
      </motion.div>

      {/* Card 2: LinkedIn */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [10, -10, 10] }}
        transition={{
          repeat: Infinity,
          type: "spring",
          stiffness: 100,
          damping: 10,
        }}
        className="liquid-glass frosted-iridescence group relative overflow-hidden rounded-2xl bg-white/5 p-6 backdrop-blur-3xl flex flex-col justify-between h-48 hover:border-white/20 transition-all duration-300"
      >
        <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-30 filter blur-xl group-hover:blur-md transition-all duration-700 bg-gradient-to-bl from-cyan-500/20 to-violet-500/20" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-3">
            <Icons.linkedin className="w-8 h-8 text-[#e5e5e7]" />
            <h3 className="text-xl font-semibold text-[#e5e5e7] tracking-tight">LinkedIn</h3>
          </div>
          
          <div className="mt-auto">
            <p className="text-xs text-white/50 mb-3">linkedin.com/in/somyagautam</p>
            <button className="flex items-center justify-center w-full py-2.5 px-4 bg-white/10 hover:bg-violet-500/30 hover:border-violet-500/50 text-[#e5e5e7] rounded-lg border border-white/10 backdrop-blur-sm transition-all text-sm font-medium group-hover:bg-cyan-500/20 group-hover:text-white">
              Connect
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
