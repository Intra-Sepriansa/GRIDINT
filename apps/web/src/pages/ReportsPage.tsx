import { Link } from "react-router-dom";
import { Calendar, ExternalLink, FileText, Trash2, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDeleteProjectMutation, useGetProjectsQuery } from "@/store/api";

export function ReportsPage() {
  const { data: projects = [], isLoading } = useGetProjectsQuery();
  const [deleteProject] = useDeleteProjectMutation();

  const handleDelete = async (id: string) => {
    const ok = window.confirm("Delete this project? This cannot be undone.");
    if (!ok) return;
    await deleteProject(id);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-ink/10 bg-white/80 p-6 shadow-soft surface-grid animate-fade-up">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold">Report Projects</h2>
            <p className="text-sm text-ink/60">Manage saved reports, metadata, and exports.</p>
          </div>
          <Badge variant="accent">{projects.length} Active</Badge>
        </div>
      </div>

      {isLoading && (
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-6 text-sm text-ink/60 shadow-soft">
          Loading projects...
        </div>
      )}

      {!isLoading && projects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-ink/20 bg-white/70 p-10 text-center">
          <FileText className="mx-auto h-10 w-10 text-ink/40" />
          <p className="mt-3 text-sm text-ink/60">No projects saved yet. Create one in the editor.</p>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {projects.map((project) => {
          const metadata = (project.metadata ?? {}) as Record<string, unknown>;
          const source = metadata.source ? String(metadata.source) : "-";
          const date = metadata.date ? String(metadata.date) : "-";

          return (
            <div
              key={project.id}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 shadow-soft transition hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Project</p>
                  <h3 className="font-display text-xl font-semibold">{project.name}</h3>
                </div>
                <Badge variant="ghost">Updated {new Date(project.updatedAt).toLocaleDateString()}</Badge>
              </div>

              <div className="mt-4 grid gap-2 text-sm text-ink/70">
                <div className="flex items-center gap-2">
                  <Warehouse className="h-4 w-4 text-ink/40" />
                  <span>Source: {source}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-ink/40" />
                  <span>Date: {date}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild variant="outline">
                  <Link to={`/editor/${project.id}`}>
                    <ExternalLink className="h-4 w-4" />
                    Open Editor
                  </Link>
                </Button>
                <Button variant="ghost" onClick={() => handleDelete(project.id)}>
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
