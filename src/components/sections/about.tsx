import { BentoCard } from "@/components/ui/bento-card";
import { siteConfig } from "@/config/site";

export function About() {
  const { about } = siteConfig;

  return (
    <BentoCard className="col-span-2 md:col-span-4 md:row-span-2 p-6 sm:p-8 md:p-12 min-h-fit md:min-h-[220px]">
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="text-foreground/40 font-mono text-[10px] md:text-xs tracking-widest uppercase font-semibold flex items-center gap-2 md:gap-3">
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
          {about.status}
        </div>
        
        <div className="flex flex-col gap-4 md:gap-6 font-medium tracking-tight">
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground/90 leading-tight">
            {about.headline}
          </p>
          <p className="text-foreground/70 text-base md:text-xl leading-relaxed max-w-4xl tracking-tight" dangerouslySetInnerHTML={{ __html: about.description }} />
          
          <div className="mt-2 md:mt-4 space-y-3 md:space-y-4">
            <h3 className="text-lg md:text-2xl font-bold flex items-center gap-2 text-foreground/90">
              💼 What I Do
            </h3>
            <ul className="space-y-3 md:space-y-4 text-sm md:text-lg text-foreground/60 leading-relaxed max-w-4xl list-disc list-inside">
              {about.whatIDo.map((item, i) => (
                <li key={i} className="pl-1">
                  <strong className="text-foreground/80 font-semibold">{item.title}</strong> {item.desc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
