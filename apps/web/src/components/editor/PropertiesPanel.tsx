import { AlignCenter, AlignLeft, AlignRight, FlipHorizontal, FlipVertical, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCanvas, setGrid, updateNode } from "@/store/editorSlice";

export function PropertiesPanel() {
  const dispatch = useAppDispatch();
  const { canvas, grid, nodes, selectedId } = useAppSelector((state) => state.editor);
  const selected = nodes.find((node) => node.id === selectedId) ?? null;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-ink/10 bg-white/70 p-4 shadow-soft">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-ink/60" />
          <p className="text-sm font-semibold">Canvas Settings</p>
        </div>
        <div className="mt-4 grid gap-3">
          <div className="grid gap-2">
            <Label>Background</Label>
            <Input
              value={canvas.background}
              onChange={(event) => dispatch(setCanvas({ background: event.target.value }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label>Width</Label>
              <Input
                type="number"
                value={canvas.width}
                onChange={(event) => dispatch(setCanvas({ width: Number(event.target.value) }))}
              />
            </div>
            <div className="grid gap-2">
              <Label>Height</Label>
              <Input
                type="number"
                value={canvas.height}
                onChange={(event) => dispatch(setCanvas({ height: Number(event.target.value) }))}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-ink/10 bg-white/70 p-4 shadow-soft">
        <p className="text-sm font-semibold">Grid & Snap</p>
        <div className="mt-3 space-y-3">
          <div className="flex items-center justify-between">
            <Label>Show Grid</Label>
            <input
              type="checkbox"
              checked={grid.enabled}
              onChange={(event) => dispatch(setGrid({ enabled: event.target.checked }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label>Snap to Grid</Label>
            <input
              type="checkbox"
              checked={grid.snap}
              onChange={(event) => dispatch(setGrid({ snap: event.target.checked }))}
            />
          </div>
          <div className="grid gap-2">
            <Label>Grid Size</Label>
            <Slider
              min={20}
              max={100}
              step={5}
              value={[grid.size]}
              onValueChange={(value) => dispatch(setGrid({ size: value[0] }))}
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-ink/10 bg-white/70 p-4 shadow-soft">
        <p className="text-sm font-semibold">Selection</p>
        {!selected && <p className="mt-3 text-xs text-ink/60">Select a layer to edit properties.</p>}
        {selected && (
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label>X</Label>
                <Input
                  type="number"
                  value={Math.round(selected.x)}
                  onChange={(event) =>
                    dispatch(updateNode({ id: selected.id, changes: { x: Number(event.target.value) } }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>Y</Label>
                <Input
                  type="number"
                  value={Math.round(selected.y)}
                  onChange={(event) =>
                    dispatch(updateNode({ id: selected.id, changes: { y: Number(event.target.value) } }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>Width</Label>
                <Input
                  type="number"
                  value={Math.round(selected.width)}
                  onChange={(event) =>
                    dispatch(updateNode({ id: selected.id, changes: { width: Number(event.target.value) } }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>Height</Label>
                <Input
                  type="number"
                  value={Math.round(selected.height)}
                  onChange={(event) =>
                    dispatch(updateNode({ id: selected.id, changes: { height: Number(event.target.value) } }))
                  }
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Opacity</Label>
              <Slider
                min={0}
                max={1}
                step={0.05}
                value={[selected.opacity]}
                onValueChange={(value) =>
                  dispatch(updateNode({ id: selected.id, changes: { opacity: value[0] } }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Rotation</Label>
              <Slider
                min={0}
                max={360}
                step={1}
                value={[selected.rotation]}
                onValueChange={(value) =>
                  dispatch(updateNode({ id: selected.id, changes: { rotation: value[0] } }))
                }
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  dispatch(updateNode({ id: selected.id, changes: { scaleX: selected.scaleX * -1 } }))
                }
              >
                <FlipHorizontal className="h-4 w-4" />
                Flip X
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  dispatch(updateNode({ id: selected.id, changes: { scaleY: selected.scaleY * -1 } }))
                }
              >
                <FlipVertical className="h-4 w-4" />
                Flip Y
              </Button>
            </div>

            {selected.type === "text" && (
              <div className="space-y-3">
                <div className="grid gap-2">
                  <Label>Text</Label>
                  <Input
                    value={selected.text ?? ""}
                    onChange={(event) =>
                      dispatch(updateNode({ id: selected.id, changes: { text: event.target.value } }))
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Font Size</Label>
                  <Input
                    type="number"
                    value={selected.fontSize ?? 24}
                    onChange={(event) =>
                      dispatch(updateNode({
                        id: selected.id,
                        changes: { fontSize: Number(event.target.value) },
                      }))
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Color</Label>
                  <Input
                    value={selected.fill ?? "#111111"}
                    onChange={(event) =>
                      dispatch(updateNode({ id: selected.id, changes: { fill: event.target.value } }))
                    }
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      dispatch(updateNode({ id: selected.id, changes: { align: "left" } }))
                    }
                  >
                    <AlignLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      dispatch(updateNode({ id: selected.id, changes: { align: "center" } }))
                    }
                  >
                    <AlignCenter className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      dispatch(updateNode({ id: selected.id, changes: { align: "right" } }))
                    }
                  >
                    <AlignRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {selected.type === "image" && (
              <div className="space-y-3">
                <Label>Filters</Label>
                <div className="grid gap-2">
                  <Label>Brightness</Label>
                  <Slider
                    min={-1}
                    max={1}
                    step={0.05}
                    value={[selected.filters?.brightness ?? 0]}
                    onValueChange={(value) =>
                      dispatch(
                        updateNode({
                          id: selected.id,
                          changes: {
                            filters: {
                              brightness: value[0],
                              contrast: selected.filters?.contrast ?? 0,
                              saturation: selected.filters?.saturation ?? 0,
                            },
                          },
                        })
                      )
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Contrast</Label>
                  <Slider
                    min={-100}
                    max={100}
                    step={5}
                    value={[selected.filters?.contrast ?? 0]}
                    onValueChange={(value) =>
                      dispatch(
                        updateNode({
                          id: selected.id,
                          changes: {
                            filters: {
                              brightness: selected.filters?.brightness ?? 0,
                              contrast: value[0],
                              saturation: selected.filters?.saturation ?? 0,
                            },
                          },
                        })
                      )
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Saturation</Label>
                  <Slider
                    min={-2}
                    max={2}
                    step={0.1}
                    value={[selected.filters?.saturation ?? 0]}
                    onValueChange={(value) =>
                      dispatch(
                        updateNode({
                          id: selected.id,
                          changes: {
                            filters: {
                              brightness: selected.filters?.brightness ?? 0,
                              contrast: selected.filters?.contrast ?? 0,
                              saturation: value[0],
                            },
                          },
                        })
                      )
                    }
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
