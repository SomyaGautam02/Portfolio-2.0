"use client";

import { BentoCard } from "@/components/ui/bento-card";
import { useResume } from "@/context/ResumeContext";
import { Icons } from "@/components/icons";

export function Arsenal() {
  const { arsenal } = useResume();

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold tracking-tighter text-foreground/90 px-2 flex items-center gap-2">
        <Icons.layers className="w-5 h-5 text-foreground/80" /> Technical Arsenal
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 min-h-[220px]">
        {/* Languages & Frameworks */}
        <BentoCard className="md:col-span-2 p-6 md:p-8 justify-between">
          <h3 className="text-base font-semibold tracking-wide text-foreground/80 mb-6 border-b border-border pb-3">
            Languages &amp; Frameworks
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-y-8 gap-x-2 flex-grow items-center">
            {arsenal.languages.map((item, i) => {
              const Icon = Icons[item.icon as keyof typeof Icons];
              return (
                <div key={i} className="flex flex-col items-center gap-2 md:gap-3 group cursor-pointer">
                  {Icon && <Icon className="w-6 h-6 md:w-8 md:h-8 text-foreground/70 group-hover:-translate-y-1 group-hover:text-foreground transition-all duration-300" />}
                  <span className="text-[10px] md:text-sm font-medium text-foreground/70 tracking-tight group-hover:text-foreground text-center">{item.name}</span>
                </div>
              );
            })}
          </div>
        </BentoCard>

        {/* Ecosystem */}
        <BentoCard className="md:col-span-1 p-6 justify-between">
          <h3 className="text-base font-semibold tracking-wide text-foreground/80 mb-6 border-b border-border pb-3">
            Ecosystem
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-2 flex-grow content-start">
            {arsenal.ecosystem.map((item, i) => {
              const Icon = Icons[item.icon as keyof typeof Icons];
              return (
                <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                  {Icon && <Icon className="w-5 h-5 md:w-6 md:h-6 text-foreground/70 group-hover:-translate-y-1 group-hover:text-foreground transition-all duration-300" />}
                  <span className="text-[10px] md:text-xs lg:text-sm text-foreground/70 font-medium group-hover:text-foreground text-center">{item.name}</span>
                </div>
              );
            })}
          </div>
        </BentoCard>

        {/* Methodology */}
        <BentoCard className="md:col-span-1 p-6 justify-between">
          <h3 className="text-base font-semibold tracking-wide text-foreground/80 mb-6 border-b border-border pb-3">
            Methodology
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-2 flex-grow content-start">
            {arsenal.methodology.map((item, i) => {
              const Icon = Icons[item.icon as keyof typeof Icons];
              return (
                <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                  {Icon && <Icon className="w-5 h-5 md:w-6 md:h-6 text-foreground/70 group-hover:-translate-y-1 group-hover:text-foreground transition-all duration-300" />}
                  <span className="text-[10px] md:text-xs lg:text-sm text-foreground/70 font-medium group-hover:text-foreground text-center">{item.name}</span>
                </div>
              );
            })}
          </div>
        </BentoCard>
      </div>
    </div>
  );
}
