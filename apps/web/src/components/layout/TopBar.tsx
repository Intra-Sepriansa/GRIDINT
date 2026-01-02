import { Bell, Search, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TopBar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/70 px-4 py-3 md:px-6 md:py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-soft lg:hidden">
          <img src="/logoo.png" alt="Gridint Studio" className="h-7 w-7 object-contain" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/50 md:text-sm">Workspace</p>
          <h1 className="font-display text-lg font-semibold text-ink md:text-2xl">Gridint Report Lab</h1>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden lg:flex">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            className="h-10 w-64 rounded-full border border-ink/10 bg-white/70 pl-10 pr-4 text-sm text-ink shadow-soft focus:outline-none"
            placeholder="Search projects, assets..."
          />
        </div>
        <Button variant="outline" className="hidden md:inline-flex">
          <Sparkles className="h-4 w-4" />
          Quick Action
        </Button>
        <button className="relative rounded-full p-2 text-ink/70 hover:bg-ink/10">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
        </button>
        <button className="hidden items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-sm font-semibold text-ink shadow-soft sm:flex">
          <User className="h-5 w-5" />
          Intra Team
        </button>
      </div>
    </header>
  );
}
