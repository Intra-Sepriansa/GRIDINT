import { NavLink } from "react-router-dom";
import { navItems } from "@/components/layout/navItems";
import { cn } from "@/lib/utils";

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-ink/10 bg-white/90 px-2 py-2 shadow-soft backdrop-blur lg:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60",
                isActive && "bg-ink text-sand shadow-soft"
              )
            }
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
}
