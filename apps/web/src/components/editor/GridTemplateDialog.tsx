import { LayoutGrid, Columns2, Rows2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const templates = [
  { id: "2x2", label: "Grid 2x2", rows: 2, cols: 2, gap: 20, padding: 40, icon: Rows2 },
  { id: "3x3", label: "Grid 3x3", rows: 3, cols: 3, gap: 16, padding: 32, icon: LayoutGrid },
  { id: "1x2", label: "Split 1x2", rows: 1, cols: 2, gap: 24, padding: 48, icon: Columns2 },
  { id: "custom", label: "Custom Grid", rows: 4, cols: 3, gap: 14, padding: 28, icon: LayoutGrid },
];

type GridTemplateDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (template: (typeof templates)[number]) => void;
};

export function GridTemplateDialog({ open, onOpenChange, onSelect }: GridTemplateDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Grid Templates</DialogTitle>
          <DialogDescription>Pick a layout to build a collage instantly.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          {templates.map((template) => {
            const Icon = template.icon;
            return (
              <button
                key={template.id}
                onClick={() => onSelect(template)}
                className="rounded-xl border border-ink/10 bg-white/80 p-4 text-left shadow-soft transition hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-ink/10 p-2">
                    <Icon className="h-4 w-4 text-ink/60" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{template.label}</p>
                    <p className="text-xs text-ink/60">
                      {template.rows} rows · {template.cols} cols
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
