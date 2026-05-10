"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icons } from "@/components/icons";
import { BentoCard } from "./bento-card";
import { cn } from "@/lib/utils";

export function ContactPortal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div id="contact" className="col-span-1 lg:col-span-full">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <BentoCard 
              className="p-8 md:p-12 hover:border-white/20 transition-all cursor-pointer group bg-white/5 backdrop-blur-3xl border border-white/10 flex-row items-center !justify-between gap-8 h-full min-h-[220px]"
              onClick={() => setIsOpen(true)}
            >
              <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8">
                <div className="space-y-4 text-center md:text-left">
                  <h2 className="text-2xl md:text-4xl font-bold tracking-[ -0.04em] text-foreground leading-tight">
                    Let&apos;s build something <span className="text-foreground/30 group-hover:text-foreground transition-colors duration-700">extraordinary.</span>
                  </h2>
                  <p className="text-foreground/40 text-sm md:text-lg max-w-lg mx-auto md:mx-0">
                    Currently open to new opportunities and interesting collaborations.
                  </p>
                </div>
                <div className="flex flex-col items-center gap-4 flex-shrink-0">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-foreground/5 border border-border flex items-center justify-center group-hover:scale-110 group-hover:bg-foreground/10 transition-all duration-700">
                    <Icons.send className="w-6 h-6 md:w-8 md:h-8 text-foreground/40 group-hover:text-foreground transition-colors" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/20 group-hover:text-foreground/50 transition-colors">Start Communication</span>
                </div>
              </div>
            </BentoCard>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full"
          >
            <BentoCard className="p-8 md:p-12 bg-foreground/[0.02] border-border overflow-visible relative min-h-[400px]">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-foreground/10 transition-colors text-foreground/40 hover:text-foreground z-30"
              >
                <Icons.x className="w-6 h-6" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full pt-4">
                <div className="space-y-8 flex flex-col justify-center">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-foreground">Send a Message</h3>
                    <p className="text-foreground/50 leading-relaxed">I usually respond within 24 hours. Let&apos;s talk about your project or just say hi.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-foreground/70 group">
                      <div className="w-10 h-10 rounded-lg bg-foreground/5 flex items-center justify-center border border-border group-hover:border-foreground/30 transition-colors">
                        <Icons.mail className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium">somyagautam02@gmail.com</span>
                    </div>
                  </div>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-foreground/30 ml-1">Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full bg-foreground/5 border border-border rounded-xl px-4 py-3 placeholder:text-foreground/20 text-foreground outline-none focus:border-foreground/30 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-foreground/30 ml-1">Email</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full bg-foreground/5 border border-border rounded-xl px-4 py-3 placeholder:text-foreground/20 text-foreground outline-none focus:border-foreground/30 transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-foreground/30 ml-1">Message</label>
                    <textarea 
                      placeholder="Hi, I'd like to talk about..." 
                      rows={4}
                      className="w-full bg-foreground/5 border border-border rounded-xl px-4 py-3 placeholder:text-foreground/20 text-foreground outline-none focus:border-foreground/30 transition-colors resize-none"
                    />
                  </div>
                  <button className="w-full py-4 bg-foreground text-background font-bold rounded-xl hover:opacity-90 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                    Send Message <Icons.send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </BentoCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
