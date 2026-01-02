import {
  Activity,
  ArrowUpRight,
  ClipboardList,
  Files,
  Layers,
  LayoutGrid,
  Eye,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogoCloud } from "@/components/branding/LogoCloud";
import { Link } from "react-router-dom";
import { useGetAssetsQuery, useGetProjectsQuery } from "@/store/api";

const quickActions = [
  { title: "New Collage", desc: "Instant grid templates", icon: Layers },
  { title: "Smart Cleanup", desc: "Normalize lighting", icon: Eye },
  { title: "Caption Kit", desc: "Auto text blocks", icon: Sparkles },
];

export function DashboardPage() {
  const { data: projects = [] } = useGetProjectsQuery();
  const { data: assets = [] } = useGetAssetsQuery();

  const stats = [
    { label: "Active Projects", value: String(projects.length), icon: LayoutGrid },
    { label: "Assets Tagged", value: String(assets.length), icon: Files },
    { label: "Exports Today", value: "42", icon: ClipboardList },
    { label: "Team Sessions", value: "6", icon: Activity },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-8 shadow-soft surface-grid animate-fade-up animate-grid-pan">
          <div className="flex items-center gap-3">
            <Badge variant="accent">Studio Live</Badge>
            <Badge variant="ghost">MVP</Badge>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
            Build report visuals with cinematic polish.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-ink/70">
            Gridint Studio keeps your image reports consistent: fast grid layouts, layered captions, and
            export-ready files for internal reviews.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="accent">Create Project</Button>
            <Button variant="outline">
              Explore Templates
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-ink p-8 text-sand shadow-soft animate-fade-up-delayed">
          <h3 className="font-display text-xl">Active Report Board</h3>
          <p className="mt-2 text-sm text-sand/70">
            Collaborative pipeline for store snapshots, product grids, and promo text overlays.
          </p>
          <div className="mt-6 grid gap-3">
            {quickActions.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3 rounded-xl bg-white/10 p-3">
                  <div className="rounded-lg bg-accent/20 p-2">
                    <Icon className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="text-xs text-sand/70">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 shadow-soft transition hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-ink/60" />
                <Badge variant="ghost">+12%</Badge>
              </div>
              <p className="mt-4 text-2xl font-semibold">{stat.value}</p>
              <p className="text-sm text-ink/60">{stat.label}</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-ink/10 bg-white/80 p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Recent Projects</p>
              <h3 className="font-display text-xl">Laporan Mingguan</h3>
            </div>
            <Button asChild variant="ghost">
              <Link to="/reports">View All</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4">
            {projects.length === 0 && (
              <div className="rounded-xl border border-dashed border-ink/20 bg-white/70 p-6 text-sm text-ink/60">
                No saved projects yet. Create your first report in the editor.
              </div>
            )}
            {projects.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between rounded-xl border border-ink/10 bg-white/70 p-4"
              >
                <div>
                  <p className="text-sm font-semibold">{project.name}</p>
                  <p className="text-xs text-ink/60">
                    Updated {new Date(project.updatedAt).toLocaleDateString()}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link to={`/editor/${project.id}`}>Open</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white/80 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Trusted by</p>
          <h3 className="mt-2 font-display text-xl">Internal Report Teams</h3>
          <p className="mt-2 text-sm text-ink/60">
            Logo placeholders for internal departments or partner brands.
          </p>
          <div className="mt-6">
            <LogoCloud />
          </div>
        </div>
      </section>
    </div>
  );
}
