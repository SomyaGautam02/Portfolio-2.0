import Image from "next/image";
import { BentoCard } from "@/components/ui/bento-card";
import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

export function Hero() {
  return (
    <>
      {/* Tile 1 (1x1): Profile Image - Shorter and side-by-side on mobile */}
      <BentoCard className="col-span-1 md:col-span-1 p-0 relative overflow-hidden h-full min-h-[160px] md:min-h-[220px]">
        <Image
          src="/me.png"
          alt={siteConfig.name}
          fill
          className="object-cover object-top md:object-center"
          priority
        />
      </BentoCard>

      {/* Tile 2 (2x1): Name & Subtitle - Side-by-side on mobile */}
      <div className="col-span-1 md:col-span-2 group [perspective:1000px] relative h-full w-full cursor-pointer min-h-[160px] md:min-h-[220px]">
        <div className="w-full h-full relative transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]">
          
          {/* Front Face */}
          <BentoCard className="absolute inset-0 p-5 sm:p-6 md:p-10 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] justify-center md:justify-end">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.04em] text-foreground leading-[1] max-w-[150px] sm:max-w-none">
              {siteConfig.name}
            </h1>
            <p className="text-[10px] sm:text-xs md:text-2xl text-muted-foreground tracking-widest mt-3 md:mt-4 font-bold uppercase transition-colors">
              {siteConfig.role}
            </p>
          </BentoCard>

          {/* Back Face */}
          <BentoCard className="absolute inset-0 p-5 sm:p-6 md:p-8 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateX(180deg)] gap-1 bg-gradient-to-br from-foreground/[0.05] to-transparent border-border justify-center">
            <h3 className="text-sm md:text-3xl font-bold text-foreground">
              Hello! 👋
            </h3>
            <p className="text-foreground/70 text-[9px] sm:text-base lg:text-lg leading-tight tracking-tight mt-1">
              Building in <strong className="text-foreground font-semibold">Jaipur</strong>. 
              <span className="hidden sm:inline"> Crafting seamless digital experiences.</span>
            </p>
          </BentoCard>
        </div>
      </div>

      {/* Tile 3 (1x1): Social Stack - Full width horizontal bar on mobile, vertical list on desktop */}
      <BentoCard className="col-span-2 md:col-span-1 p-4 sm:p-6 md:p-8 justify-center h-full min-h-[60px] md:min-h-[220px]">
        <div className="flex flex-row md:flex-col gap-2 md:gap-4 h-full justify-around md:justify-between items-center md:items-stretch">
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 md:gap-4 text-foreground/60 py-2 md:py-3 border-r md:border-r-0 md:border-b border-border/50 pr-4 md:pr-0 cursor-pointer hover:text-foreground transition-colors group/social w-full justify-center md:justify-start">
            <Icons.github className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 group-hover/social:scale-110 transition-transform" />
            <span className="text-[10px] md:text-sm font-bold tracking-wide">GitHub</span>
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 md:gap-4 text-foreground/60 py-2 md:py-3 border-r md:border-r-0 md:border-b border-border/50 pr-4 md:pr-0 cursor-pointer hover:text-foreground transition-colors group/social w-full justify-center md:justify-start">
            <Icons.linkedin className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 group-hover/social:scale-110 transition-transform" />
            <span className="text-[10px] md:text-sm font-bold tracking-wide">LinkedIn</span>
          </a>
          <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 md:gap-4 text-foreground/60 py-2 md:py-3 cursor-pointer hover:text-foreground transition-colors group/social w-full justify-center md:justify-start">
            <Icons.mail className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 group-hover/social:scale-110 transition-transform" />
            <span className="text-[10px] md:text-sm font-bold tracking-wide">Email</span>
          </a>
        </div>
      </BentoCard>
    </>
  );
}
