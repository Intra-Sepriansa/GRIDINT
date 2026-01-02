import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { DashboardPage } from "@/pages/DashboardPage";
import { EditorPage } from "@/pages/EditorPage";
import { AssetsPage } from "@/pages/AssetsPage";
import { ReportsPage } from "@/pages/ReportsPage";

const Placeholder = ({ title }: { title: string }) => (
  <div className="rounded-2xl border border-ink/10 bg-white/80 p-8 shadow-soft">
    <h2 className="font-display text-2xl font-semibold">{title}</h2>
    <p className="mt-2 text-sm text-ink/60">This section is coming next in the roadmap.</p>
  </div>
);

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/editor/:id" element={<EditorPage />} />
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<Placeholder title="Settings" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
