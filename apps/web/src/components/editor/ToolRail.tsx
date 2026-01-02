import {
  AlignJustify,
  Crop,
  LayoutGrid,
  ImagePlus,
  MousePointer,
  Type,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const tools = [
  { id: "select", label: "Select", icon: MousePointer },
  { id: "image", label: "Image", icon: ImagePlus },
  { id: "text", label: "Text", icon: Type },
  { id: "grid", label: "Grid", icon: LayoutGrid },
  { id: "crop", label: "Crop", icon: Crop },
];

type ToolRailProps = {
  activeTool: string;
  onToolChange: (tool: string) => void;
  onAddText: () => void;
  onUploadImage: () => void;
  onOpenAssets: () => void;
  onOpenTemplates: () => void;
};

export function ToolRail({
  activeTool,
  onToolChange,
  onAddText,
  onUploadImage,
  onOpenAssets,
  onOpenTemplates,
}: ToolRailProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white/80 p-4 shadow-soft">
      <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <Button
              key={tool.id}
              variant={isActive ? "accent" : "ghost"}
              size="sm"
              className="shrink-0 justify-start lg:w-full"
              onClick={() => onToolChange(tool.id)}
            >
              <Icon className="h-4 w-4" />
              {tool.label}
            </Button>
          );
        })}
      </div>

      <div className="flex gap-2 overflow-x-auto border-t border-ink/10 pt-4 lg:flex-col lg:overflow-visible">
        <Button variant="outline" size="sm" className="shrink-0 justify-start lg:w-full" onClick={onUploadImage}>
          <ImagePlus className="h-4 w-4" />
          Upload Image
        </Button>
        <Button variant="outline" size="sm" className="shrink-0 justify-start lg:w-full" onClick={onAddText}>
          <Type className="h-4 w-4" />
          Add Text
        </Button>
        <Button variant="outline" size="sm" className="shrink-0 justify-start lg:w-full" onClick={onOpenAssets}>
          <AlignJustify className="h-4 w-4" />
          Asset Library
        </Button>
        <Button variant="outline" size="sm" className="shrink-0 justify-start lg:w-full" onClick={onOpenTemplates}>
          <Sparkles className="h-4 w-4" />
          Grid Templates
        </Button>
      </div>
    </div>
  );
}
