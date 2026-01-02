import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { navItems } from "@/components/layout/navItems";

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-ink/10 bg-white/70 px-6 py-6 shadow-soft lg:flex">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-soft">
          <img src="/logoo.png" alt="Gridint Studio" className="h-8 w-8 object-contain" />
        </div>
        <div>
          <p className="text-lg font-semibold">Gridint Studio</p>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Report Editor</p>
        </div>
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink/70 transition hover:bg-ink/10",
                  isActive && "bg-ink text-sand shadow-soft"
                )
              }
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl bg-ink/5 p-4">
        <p className="text-sm font-semibold">System Status</p>
        <p className="mt-1 text-xs text-ink/60">All services operational</p>
        <div className="mt-3 h-1.5 w-full rounded-full bg-ink/10">
          <div className="h-1.5 w-2/3 rounded-full bg-ink" />
        </div>
      </div>
    </aside>
  );
}
