import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

export function Footer() {
  return (
    <footer className="w-full mt-20 mb-10 flex flex-col items-center gap-6">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="flex flex-col items-center text-center gap-4">
        <p className="text-foreground/40 text-sm italic tracking-tight font-medium">
          "{siteConfig.footer.quote}"
        </p>
        
        <div className="flex items-center gap-2 text-foreground/60 text-sm font-medium">
          <span>Built with</span>
          <Icons.heart className="w-4 h-4 text-red-500/80 animate-pulse" />
          <span>by</span>
          <span className="text-foreground font-bold tracking-tight">{siteConfig.name}</span>
        </div>
        
        <div className="text-foreground/20 text-[10px] uppercase tracking-[0.2em] font-bold mt-2">
          © {new Date().getFullYear()} All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
