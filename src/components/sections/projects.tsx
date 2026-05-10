import { BentoCard } from "@/components/ui/bento-card";
import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

export function Projects() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl font-bold tracking-tighter text-foreground/90 flex items-center gap-2">
          <Icons.star className="w-5 h-5 text-yellow-500 fill-yellow-500/20" /> Featured Projects
        </h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {siteConfig.projects.map((project, i) => (
          <a key={i} href={project.github} target="_blank" rel="noopener noreferrer" className="group [perspective:1000px] h-full min-h-[380px] w-full cursor-pointer relative z-10 block">
            <div className="w-full h-full relative transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]">
              
              {/* Front Face: All Info except Description */}
              <BentoCard 
                className="absolute inset-0 p-8 flex flex-col border-border transition-all duration-700 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] overflow-hidden bg-background"
              >
                {/* Clean gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.03] to-transparent z-10 pointer-events-none" />
                
                {/* Subtle static noise pattern */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-5 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] pointer-events-none" />

                <div className="relative z-20 flex flex-col h-full transform transition-transform duration-700 group-hover:scale-[1.02]">
                   
                   {/* Top Header: Title, Subtitle, and GitHub */}
                   <div className="flex justify-between items-start mb-6 gap-4">
                     <div>
                       <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground drop-shadow-sm">
                          {project.title}
                       </h2>
                       <p className="text-foreground/60 text-xs md:text-sm font-medium mt-1 uppercase tracking-widest drop-shadow-sm">
                          {project.subtitle}
                       </p>
                     </div>
                     
                     <div 
                       className="w-10 h-10 rounded-full bg-foreground/5 border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all duration-300 flex-shrink-0 z-30"
                       aria-label={`View ${project.title} on GitHub`}
                     >
                       <Icons.github className="w-5 h-5" />
                     </div>
                   </div>

                   {/* Quote Centered in the remaining space */}
                   <div className="flex-grow flex items-center w-full">
                     <div className="border-l-2 border-border pl-4 py-2">
                       <p className="text-sm md:text-base font-normal text-foreground/50 italic tracking-tight leading-relaxed">
                         "{project.quote}"
                       </p>
                     </div>
                   </div>

                   {/* Tech Stack Tags at the absolute bottom */}
                   <div className="flex flex-wrap gap-2 mt-auto w-full">
                     {project.tech.map((tag, j) => (
                       <span 
                         key={j} 
                         className="px-3 py-1.5 text-[11px] font-bold tracking-wider uppercase rounded-md bg-foreground/5 border border-border text-foreground/60 hover:text-foreground hover:bg-foreground/10 transition-colors cursor-default"
                       >
                         {tag}
                       </span>
                     ))}
                   </div>
                </div>
              </BentoCard>

              {/* Back Face: Description Only */}
              <BentoCard 
                className="absolute inset-0 p-8 xl:p-10 flex flex-col h-full bg-background backdrop-blur-xl border-border shadow-2xl [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateX(180deg)] overflow-hidden items-center justify-center text-center"
              >
                <div className="relative z-10">
                  <Icons.star className="w-8 h-8 text-foreground/10 mx-auto mb-6" />
                  <p className="text-foreground/70 leading-relaxed text-sm md:text-base font-medium custom-scrollbar">
                    {project.desc}
                  </p>
                </div>
              </BentoCard>

            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
