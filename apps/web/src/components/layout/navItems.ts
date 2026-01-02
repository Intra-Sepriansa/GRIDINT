import {
  LayoutGrid,
  Sparkles,
  Image as ImageIcon,
  Layers,
  Settings,
} from "lucide-react";

export const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutGrid },
  { to: "/editor", label: "Editor", icon: Sparkles },
  { to: "/assets", label: "Assets", icon: ImageIcon },
  { to: "/reports", label: "Reports", icon: Layers },
  { to: "/settings", label: "Settings", icon: Settings },
];
