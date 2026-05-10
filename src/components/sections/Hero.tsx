import Image from "next/image";
import { BentoCard } from "@/components/ui/bento-card";
import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

export function Hero() {
  return (
    <>
      {/* Tile 1 (1x1): Profile Image */}
      <BentoCard className="col-span-2 md:col-span-1 p-0 relative overflow-hidden h-full min-h-[300px] md:min-h-[220px]">
        <Image
          src="/me.png"
          alt={siteConfig.name}
          fill
          className="object-cover object-top md:object-center"
          priority
        />
      </BentoCard>

      {/* Tile 2 (2x1): Name & Subtitle (Flip Card) */}
      <div className="col-span-1 md:col-span-2 group [perspective:1000px] relative h-full w-full cursor-pointer min-h-[220px]">
        <div className="w-full h-full relative transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]">
          
          {/* Front Face */}
          <BentoCard className="absolute inset-0 p-5 sm:p-6 md:p-10 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] !justify-end">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-[ -0.04em] text-foreground leading-[0.9] max-w-[100px] sm:max-w-none">
              {siteConfig.name}
            </h1>
            <p className="text-[10px] sm:text-xs md:text-2xl text-muted-foreground tracking-widest mt-3 md:mt-4 font-bold uppercase transition-colors">
              {siteConfig.role}
            </p>
          </BentoCard>

          {/* Back Face */}
          <BentoCard className="absolute inset-0 p-5 sm:p-6 md:p-8 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateX(180deg)] gap-1 bg-gradient-to-br from-foreground/[0.05] to-transparent border-border !justify-center">
            <h3 className="text-base md:text-3xl font-bold text-foreground">
              Hello! 👋
            </h3>
            <p className="text-foreground/70 text-[10px] sm:text-base lg:text-lg leading-tight tracking-tight mt-1">
              Building in <strong className="text-foreground font-semibold">Jaipur</strong>. 
              <span className="hidden sm:inline"> Crafting seamless digital experiences.</span>
            </p>
          </BentoCard>
        </div>
      </div>

      {/* Tile 3 (1x1): Social Stack */}
      <BentoCard className="col-span-1 md:col-span-1 p-5 sm:p-6 md:p-8 !justify-center h-full min-h-[220px]">
        <div className="flex flex-col gap-2 h-full justify-around md:justify-between">
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 md:gap-4 text-foreground/60 py-3 border-b border-border/50 cursor-pointer hover:text-foreground transition-colors group/social">
            <Icons.github className="w-5 h-5 flex-shrink-0 group-hover/social:scale-110 transition-transform" />
            <span className="text-[11px] md:text-sm font-bold tracking-wide">GitHub</span>
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 md:gap-4 text-foreground/60 py-3 border-b border-border/50 cursor-pointer hover:text-foreground transition-colors group/social">
            <Icons.linkedin className="w-5 h-5 flex-shrink-0 group-hover/social:scale-110 transition-transform" />
            <span className="text-[11px] md:text-sm font-bold tracking-wide">LinkedIn</span>
          </a>
          <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 md:gap-4 text-foreground/60 py-3 cursor-pointer hover:text-foreground transition-colors group/social">
            <Icons.mail className="w-5 h-5 flex-shrink-0 group-hover/social:scale-110 transition-transform" />
            <span className="text-[11px] md:text-sm font-bold tracking-wide">Email</span>
          </a>
        </div>
      </BentoCard>
    </>
  );
}
