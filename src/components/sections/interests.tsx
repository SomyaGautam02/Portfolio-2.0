import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Interests() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tighter text-foreground/90 px-2 flex items-center gap-2">
          <Icons.heart className="w-5 h-5 text-rose-500 fill-rose-500" /> Life Beyond Code
        </h2>
        <p className="text-foreground/50 px-2 text-sm md:text-base max-w-2xl">
          Exploring the physical and digital realms. Here are some of my personal interests when I&apos;m away from the keyboard.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 min-h-[160px]">
        {siteConfig.interests.map((interest, i) => {
          const Icon = Icons[interest.icon as keyof typeof Icons];
          
          const borderColor = interest.color === "red" ? "hover:border-red-500/40" :
                              interest.color === "blue" ? "hover:border-blue-500/40" :
                              interest.color === "emerald" ? "hover:border-emerald-500/40" :
                              interest.color === "orange" ? "hover:border-orange-500/40" :
                              "hover:border-purple-500/40";

          const fromColor = interest.color === "red" ? "from-red-500/10" :
                            interest.color === "blue" ? "from-blue-500/10" :
                            interest.color === "emerald" ? "from-emerald-500/10" :
                            interest.color === "orange" ? "from-orange-500/10" :
                            "from-purple-500/10";

          const iconColor = interest.color === "red" ? "group-hover:text-red-500 dark:group-hover:text-red-400" :
                            interest.color === "blue" ? "group-hover:text-blue-500 dark:group-hover:text-blue-400" :
                            interest.color === "emerald" ? "group-hover:text-emerald-500 dark:group-hover:text-emerald-400" :
                            interest.color === "orange" ? "group-hover:text-orange-500 dark:group-hover:text-orange-400" :
                            "group-hover:text-purple-500 dark:group-hover:text-purple-400";
                            
          const titleColor = interest.color === "red" ? "group-hover:text-red-600 dark:group-hover:text-red-300" :
                             interest.color === "blue" ? "group-hover:text-blue-600 dark:group-hover:text-blue-300" :
                             interest.color === "emerald" ? "group-hover:text-emerald-600 dark:group-hover:text-emerald-300" :
                             interest.color === "orange" ? "group-hover:text-orange-600 dark:group-hover:text-orange-300" :
                             "group-hover:text-purple-600 dark:group-hover:text-purple-300";

          const pColor = interest.color === "red" ? "group-hover:text-red-500/70" :
                         interest.color === "blue" ? "group-hover:text-blue-500/70" :
                         interest.color === "emerald" ? "group-hover:text-emerald-500/70" :
                         interest.color === "orange" ? "group-hover:text-orange-500/70" :
                         "group-hover:text-purple-500/70";

          return (
            <div 
              key={i} 
              className={cn(
                "glass-matte flex flex-col justify-center items-center text-center gap-3 p-6 group cursor-pointer relative overflow-hidden transition-all duration-500",
                "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(0,112,243,0.3)] hover:bg-blue-500/[0.02]"
              )}
            >
              {/* Neon Glow Layer */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Inner Glow Bloom */}
              <div className="absolute -inset-px rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_20px_rgba(0,112,243,0.2)]" />

              {Icon && (
                <Icon 
                  className={cn(
                    "w-10 h-10 md:w-12 md:h-12 text-foreground/20 transition-all duration-500 z-10",
                    "group-hover:text-blue-400 group-hover:scale-110 group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_12px_rgba(96,165,250,0.8)]"
                  )} 
                />
              )}
              
              <span className="text-foreground/80 font-mono text-sm uppercase tracking-widest font-semibold mt-2 z-10 transition-colors group-hover:text-blue-100">
                {interest.title}
              </span>
              
              <span className="text-foreground/40 text-[11px] md:text-xs italic z-10 max-w-[120px] transition-colors group-hover:text-blue-300/60">
                {interest.note}
              </span>

              {/* Bottom Neon Line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-blue-500/50 group-hover:w-full transition-all duration-700 shadow-[0_0_10px_rgba(59,130,246,1)]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
