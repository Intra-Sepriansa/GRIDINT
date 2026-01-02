import { Save, Undo2, Redo2, ImagePlus, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ExportMenu } from "@/components/editor/ExportMenu";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { redo, undo } from "@/store/editorSlice";
import { setProjectName as setName } from "@/store/projectSlice";

type EditorHeaderProps = {
  onExport: (format: "png" | "jpg" | "pdf") => void;
  onSaveProject: () => void;
  onOpenAssets: () => void;
  onOpenTemplates: () => void;
};

export function EditorHeader({ onExport, onSaveProject, onOpenAssets, onOpenTemplates }: EditorHeaderProps) {
  const dispatch = useAppDispatch();
  const name = useAppSelector((state) => state.project.name);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white/80 p-4 shadow-soft lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <Input
          value={name}
          onChange={(event) => dispatch(setName(event.target.value))}
          className="h-10 w-full font-semibold sm:w-72"
        />
        <Button variant="outline" size="sm" onClick={onOpenAssets}>
          <ImagePlus className="h-4 w-4" />
          Assets
        </Button>
        <Button variant="outline" size="sm" onClick={onOpenTemplates}>
          <LayoutGrid className="h-4 w-4" />
          Templates
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => dispatch(undo())}>
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => dispatch(redo())}>
          <Redo2 className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={onSaveProject}>
          <Save className="h-4 w-4" />
          Save
        </Button>
        <ExportMenu onExport={onExport} />
      </div>
    </div>
  );
}
