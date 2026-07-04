"use client";

import { useState } from "react";
import { BentoCard } from "@/components/ui/bento-card";
import { useResume } from "@/context/ResumeContext";
import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

export function Qualifications() {
  const resume = useResume();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <>
      {/* CV Actions Card */}
      <BentoCard className="md:col-span-1 p-6 flex flex-col justify-between min-h-[220px]">
        <div className="flex items-center gap-3 mb-4">
          <Icons.fileText className="w-8 h-8 text-foreground/80" />
          <h3 className="text-xl font-semibold text-foreground/90 tracking-tight">Curriculum Vitae</h3>
        </div>
        <p className="text-sm text-foreground/50 mb-6 flex-grow leading-relaxed">
          View or download my full resume for a detailed look at my professional journey.
        </p>
        <div className="flex flex-col gap-3 mt-auto">
          <a
            href={resume.cvLink}
            download
            className="flex items-center gap-2 justify-center w-full py-2.5 px-4 bg-foreground/10 hover:bg-foreground/20 text-foreground rounded-lg border border-border transition-all text-sm font-medium backdrop-blur-sm shadow-sm"
          >
            <Icons.download className="w-4 h-4" /> Download CV
          </a>
          <button
            onClick={() => setIsPreviewOpen(true)}
            className="flex items-center gap-2 justify-center w-full py-2.5 px-4 hover:bg-foreground/5 text-foreground/70 hover:text-foreground rounded-lg border border-transparent hover:border-border transition-all text-sm font-medium group"
          >
            <Icons.eye className="w-4 h-4 group-hover:scale-110 transition-transform" /> In-Site Preview
          </button>
        </div>
      </BentoCard>

      {/* Education Timeline */}
      <BentoCard className="md:col-span-3 p-6 md:p-8 min-h-[220px] flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-8">
          <Icons.graduationCap className="w-6 h-6 text-foreground/80" />
          <h3 className="text-xl md:text-2xl font-semibold text-foreground/90 tracking-tight">Education</h3>
        </div>
        
        <div className="relative border-l border-border ml-3 md:ml-4 space-y-8 pb-2">
          {siteConfig.education.map((edu, idx) => (
            <div key={idx} className="relative pl-8 md:pl-10 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-foreground/20 ring-4 ring-background/40 group-hover:bg-foreground/60 transition-colors duration-300" />
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 md:gap-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground/90 group-hover:text-foreground transition-colors">
                    {edu.degree}
                  </h4>
                  <p className="text-foreground/60 text-sm md:text-base mt-1 leading-snug max-w-md">
                    {edu.institution}
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-1 mt-1 md:mt-0 flex-shrink-0">
                  <div className="flex items-center gap-1.5 text-foreground/40 text-xs md:text-sm font-medium">
                    <Icons.calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </div>
                  {edu.score && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-foreground/10 text-foreground/80 border border-border mt-1 hidden md:flex">
                      {edu.score}
                    </span>
                  )}
                </div>
                {/* Mobile score display */}
                {edu.score && (
                  <div className="md:hidden mt-1">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-foreground/10 text-foreground/80 border border-border">
                      {edu.score}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </BentoCard>

      {/* CV Preview Modal */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl h-[90vh] bg-zinc-950 border border-white/10 rounded-[2rem] overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                  <Icons.fileText className="w-5 h-5 text-foreground/80" />
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-bold text-foreground/90 leading-none">Resume Preview</h3>
                  <p className="text-[10px] text-foreground/40 mt-1 uppercase tracking-widest font-medium">Digital Version</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <a
                  href={resume.cvLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-2 py-2 px-4 text-xs font-bold text-foreground/60 hover:text-white hover:bg-white/10 rounded-xl transition-all border border-transparent hover:border-white/10"
                >
                  <Icons.externalLink className="w-4 h-4" /> Open Original
                </a>
                <a
                  href={resume.cvLink}
                  download={resume.cvLink.startsWith('/') ? "Somya_Gautam_Resume.pdf" : undefined}
                  className="flex items-center gap-2 py-2 px-4 text-xs font-bold bg-white text-black hover:bg-white/90 rounded-xl transition-all shadow-lg"
                >
                  <Icons.download className="w-4 h-4" /> Download
                </a>
                <div className="w-px h-6 bg-white/10 mx-2 hidden md:block" />
                <button 
                  onClick={() => setIsPreviewOpen(false)}
                  className="p-2 text-foreground/40 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                  <Icons.x className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Iframe Area */}
            <div className="flex-grow w-full bg-black/40 relative">
              <iframe 
                src={resume.cvLink.includes('drive.google.com') ? resume.cvLink.replace('/view', '/preview') : resume.cvLink} 
                className="absolute inset-0 w-full h-full border-none opacity-0 animate-in fade-in duration-1000 fill-mode-forwards"
                title="Resume Preview"
                onLoad={(e) => {
                  (e.target as HTMLIFrameElement).style.opacity = '1';
                }}
              />
              
              {/* Fallback / Loading State */}
              <div className="absolute inset-0 flex flex-col items-center justify-center -z-10 bg-zinc-950">
                <div className="w-12 h-12 border-2 border-white/10 border-t-white/60 rounded-full animate-spin mb-6" />
                <Icons.fileText className="w-16 h-16 text-foreground/5 mb-4" />
                <p className="text-foreground/30 text-sm font-medium">
                  {resume.cvLink === "/resume.pdf" 
                    ? "Place your 'resume.pdf' in the public folder to activate this preview." 
                    : "Connecting to secure document server..."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
