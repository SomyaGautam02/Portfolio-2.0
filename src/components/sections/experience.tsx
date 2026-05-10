import { BentoCard } from "@/components/ui/bento-card";
import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

export function Experience() {
  return (
    <div className="flex flex-col gap-6 w-full mt-4">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl font-bold tracking-tighter text-foreground/90 flex items-center gap-2">
          <Icons.briefcase className="w-5 h-5 text-indigo-500 dark:text-indigo-400 fill-indigo-500/20 dark:fill-indigo-400/20" /> Professional Experience
        </h2>
      </div>

      <div className="flex flex-col gap-6">
        {siteConfig.experience.map((exp, i) => (
          <BentoCard 
            key={i} 
            hasHover
            className="p-6 md:p-8 flex flex-col relative overflow-hidden group transition-all duration-700"
          >
            {/* Cinematic Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.03] via-transparent to-purple-500/[0.05] pointer-events-none transition-opacity duration-700 opacity-0 group-hover:opacity-100" />
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none transition-all duration-1000 group-hover:bg-indigo-500/20" />
            
            {/* Deep Bottom Glow - Layered for depth */}
            <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[90%] h-80 bg-gradient-to-t from-indigo-600/20 via-indigo-600/5 to-transparent rounded-full blur-[100px] pointer-events-none transition-all duration-1000 opacity-0 group-hover:opacity-100 group-hover:-bottom-20" />
            <div className="absolute -bottom-2 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent pointer-events-none transition-all duration-1000 opacity-0 group-hover:opacity-100 scale-x-50 group-hover:scale-100" />
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-1/2 h-20 bg-indigo-400/10 blur-[40px] pointer-events-none transition-all duration-1000 opacity-0 group-hover:opacity-100" />

            {/* Company Header */}
            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-5 mb-10">
              <div className="flex flex-col">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground/90 group-hover:text-foreground transition-colors duration-300">
                  {exp.company}
                </h3>
                <div className="flex items-center gap-3 mt-1.5 font-sans">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 dark:text-indigo-300 uppercase tracking-widest text-[10px] md:text-[11px] font-bold">
                    <Icons.target className="w-3 h-3" /> {exp.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Premium Glowing Timeline */}
            <div className="relative border-l-2 border-border group-hover:border-indigo-500/50 group-hover:shadow-[ -2px_0_15px_-3px_rgba(129,140,248,0.2)] transition-all duration-700 ml-6 md:ml-7 space-y-12 pb-2 z-10">
              {exp.roles.map((role, j) => (
                <div key={j} className="relative pl-8 md:pl-12 group/role">
                  {/* Timeline Dot (Glowing hollow circle) */}
                  <div className="absolute -left-[10px] top-1.5 w-[18px] h-[18px] rounded-full bg-background border-2 border-border group-hover/role:border-indigo-400 group-hover/role:shadow-[0_0_12px_rgba(129,140,248,0.5)] transition-all duration-500 z-20" />
                  
                  {/* Title & Date Row */}
                  <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-3 mb-5">
                    <div>
                      <h4 className="text-lg md:text-xl font-bold text-foreground/80 group-hover/role:text-indigo-600 dark:group-hover/role:text-indigo-300 transition-colors duration-300 tracking-tight">
                        {role.title}
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-foreground/5 border border-border text-foreground/60 text-xs font-medium whitespace-nowrap shadow-inner shadow-foreground/5">
                      <Icons.calendar className="w-3.5 h-3.5" />
                      {role.period}
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <ul className="space-y-4">
                    {role.responsibilities.map((resp, k) => (
                      <li key={k} className="text-foreground/60 group-hover/role:text-foreground/80 text-[13.5px] md:text-[14.5px] leading-relaxed flex items-start gap-3.5 transition-colors duration-300 font-medium">
                        <Icons.activity className="w-4 h-4 text-foreground/20 mt-1 flex-shrink-0 group-hover/role:text-indigo-400 group-hover/role:opacity-100 transition-all duration-300" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </BentoCard>
        ))}
      </div>
    </div>
  );
}
