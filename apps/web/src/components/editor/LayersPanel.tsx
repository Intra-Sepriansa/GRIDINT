import { Eye, EyeOff, Lock, Unlock, ChevronUp, ChevronDown, Image as ImageIcon, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { reorderNode, selectNode, toggleLock, toggleVisibility } from "@/store/editorSlice";

export function LayersPanel() {
  const dispatch = useAppDispatch();
  const { nodes, selectedId } = useAppSelector((state) => state.editor);

  return (
    <div className="space-y-3">
      {nodes.length === 0 && <p className="text-xs text-ink/60">No layers yet. Add text or images.</p>}
      {nodes
        .slice()
        .reverse()
        .map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <div
              key={node.id}
              className={`flex items-center justify-between rounded-lg border border-ink/10 bg-white/80 p-3 ${
                isSelected ? "ring-2 ring-ink/30" : ""
              }`}
            >
              <button
                onClick={() => dispatch(selectNode(node.id))}
                className="flex flex-1 items-center gap-2 text-left"
              >
                <div className="rounded-md bg-ink/10 p-2">
                  {node.type === "image" ? (
                    <ImageIcon className="h-4 w-4 text-ink/60" />
                  ) : (
                    <Type className="h-4 w-4 text-ink/60" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold">{node.name}</p>
                  <p className="text-xs text-ink/60">{node.type}</p>
                </div>
              </button>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => dispatch(toggleVisibility(node.id))}>
                  {node.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => dispatch(toggleLock(node.id))}>
                  {node.locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => dispatch(reorderNode({ id: node.id, direction: "up" }))}
                >
                  <ChevronUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => dispatch(reorderNode({ id: node.id, direction: "down" }))}
                >
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
    </div>
  );
}
