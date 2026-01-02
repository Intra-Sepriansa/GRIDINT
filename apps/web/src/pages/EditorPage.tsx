import { useEffect, useMemo, useRef, useState } from "react";
import Konva from "konva";
import { FileText, Image as ImageIcon, Loader2, Type } from "lucide-react";
import { EditorCanvas } from "@/components/editor/EditorCanvas";
import { ToolRail } from "@/components/editor/ToolRail";
import { PropertiesPanel } from "@/components/editor/PropertiesPanel";
import { LayersPanel } from "@/components/editor/LayersPanel";
import { MetadataPanel } from "@/components/editor/MetadataPanel";
import { EditorHeader } from "@/components/editor/EditorHeader";
import { AssetSheet } from "@/components/editor/AssetSheet";
import { GridTemplateDialog } from "@/components/editor/GridTemplateDialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addNode, hydrateEditor, resetEditor, setTool, updateNode, updateNodesBulk } from "@/store/editorSlice";
import { resetProject, setProject } from "@/store/projectSlice";
import {
  useCreateProjectMutation,
  useExportProjectMutation,
  useGetProjectQuery,
  useUpdateProjectMutation,
  useUploadAssetMutation,
} from "@/store/api";
import type { EditorNode } from "@/types/editor";
import { useParams } from "react-router-dom";

const makePlaceholder = (label: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#e9e1d6"/><rect x="32" y="32" width="736" height="536" rx="28" fill="#f8f4ee" stroke="#d6cdbd" stroke-width="4"/><text x="400" y="300" text-anchor="middle" font-family="Work Sans" font-size="32" fill="#9c8f7b">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export function EditorPage() {
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const stageRef = useRef<Konva.Stage>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hydratedRef = useRef<string | null>(null);
  const [assetOpen, setAssetOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [exportProject] = useExportProjectMutation();
  const [uploadAsset] = useUploadAssetMutation();
  const [createProject] = useCreateProjectMutation();
  const [updateProject] = useUpdateProjectMutation();
  const [exportUrl, setExportUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";

  const { data: remoteProject } = useGetProjectQuery(id ?? "", { skip: !id });

  const { canvas, nodes, tool, selectedId } = useAppSelector((state) => state.editor);
  const project = useAppSelector((state) => state.project);
  const selectedNode = nodes.find((node) => node.id === selectedId);

  useEffect(() => {
    if (!id) {
      dispatch(resetEditor());
      dispatch(resetProject());
      hydratedRef.current = null;
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (!remoteProject || hydratedRef.current === remoteProject.id) return;

    const canvas = (remoteProject.canvas ?? {}) as Record<string, unknown>;
    const nodes = Array.isArray(canvas.nodes) ? (canvas.nodes as EditorNode[]) : [];
    const metadata = (remoteProject.metadata ?? {}) as Record<string, unknown>;

    dispatch(
      hydrateEditor({
        canvas: {
          width: Number(canvas.width ?? 1200),
          height: Number(canvas.height ?? 800),
          background: String(canvas.background ?? "#f5f0e6"),
        },
        nodes,
      })
    );

    dispatch(
      setProject({
        id: remoteProject.id,
        name: remoteProject.name,
        metadata: {
          source: metadata.source ? String(metadata.source) : "",
          date: metadata.date ? String(metadata.date) : new Date().toISOString().slice(0, 10),
          notes: metadata.notes ? String(metadata.notes) : "",
        },
      })
    );

    hydratedRef.current = remoteProject.id;
  }, [remoteProject, dispatch]);

  const handleAddText = () => {
    const newNode: EditorNode = {
      id: crypto.randomUUID(),
      type: "text",
      name: `Text ${nodes.length + 1}`,
      x: 120,
      y: 120,
      width: 320,
      height: 80,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      visible: true,
      locked: false,
      text: "Caption area",
      fontSize: 28,
      fontFamily: "Space Grotesk",
      fill: "#1b2028",
      align: "left",
    };
    dispatch(addNode(newNode));
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const createImageNode = (src: string, name: string): EditorNode => ({
    id: crypto.randomUUID(),
    type: "image",
    name,
    x: 80,
    y: 80,
    width: 360,
    height: 260,
    rotation: 0,
    scaleX: 1,
    scaleY: 1,
    opacity: 1,
    visible: true,
    locked: false,
    src,
    filters: {
      brightness: 0,
      contrast: 0,
      saturation: 0,
    },
  });

  const replaceSelectedFrame = (src: string, name: string) => {
    if (!selectedNode || selectedNode.type !== "image" || selectedNode.fit !== "cover") {
      return false;
    }
    dispatch(
      updateNode({
        id: selectedNode.id,
        changes: {
          src,
          name,
        },
      })
    );
    return true;
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const replaced = replaceSelectedFrame(url, file.name);
    if (!replaced) {
      dispatch(addNode(createImageNode(url, file.name)));
    }
    const formData = new FormData();
    formData.append("file", file);
    await uploadAsset(formData);
    event.target.value = "";
  };

  const handleInsertAsset = (src: string, name: string) => {
    const replaced = replaceSelectedFrame(src, name);
    if (!replaced) {
      dispatch(addNode(createImageNode(src, name)));
    }
    setAssetOpen(false);
  };

  const handleTemplateSelect = (template: { rows: number; cols: number; gap: number; padding: number }) => {
    const { rows, cols, gap, padding } = template;
    const cellWidth = (canvas.width - padding * 2 - gap * (cols - 1)) / cols;
    const cellHeight = (canvas.height - padding * 2 - gap * (rows - 1)) / rows;
    const frames: EditorNode[] = [];

    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        frames.push({
          id: crypto.randomUUID(),
          type: "image",
          name: `Frame ${row * cols + col + 1}`,
          x: padding + col * (cellWidth + gap),
          y: padding + row * (cellHeight + gap),
          width: cellWidth,
          height: cellHeight,
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          visible: true,
          locked: false,
          src: makePlaceholder(`Drop Image ${row * cols + col + 1}`),
          filters: { brightness: 0, contrast: 0, saturation: 0 },
          fit: "cover",
        });
      }
    }

    dispatch(updateNodesBulk([...nodes, ...frames]));
    setTemplatesOpen(false);
  };

  const handleSaveProject = async () => {
    setSaving(true);
    const payload = {
      name: project.name,
      canvas: {
        ...canvas,
        nodes,
      },
      metadata: project.metadata,
    };

    try {
      if (project.id) {
        const updated = await updateProject({ id: project.id, body: payload }).unwrap();
        dispatch(setProject({ id: updated.id }));
      } else {
        const created = await createProject(payload).unwrap();
        dispatch(setProject({ id: created.id }));
      }
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async (format: "png" | "jpg" | "pdf") => {
    const stage = stageRef.current;
    if (!stage) return;
    const scale = stage.scaleX() || 1;
    const dataUrl = stage.toDataURL({
      pixelRatio: 2 / scale,
      mimeType: format === "jpg" ? "image/jpeg" : "image/png",
    });

    if (format !== "pdf") {
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${project.name}.${format}`;
      link.click();
    }

    const result = await exportProject({
      name: project.name.replace(/\s+/g, "-").toLowerCase(),
      format,
      dataUrl,
    }).unwrap();
    setExportUrl(`${apiUrl}${result.url}`);
  };

  const infoCards = useMemo(
    () => [
      { label: "Canvas", value: `${canvas.width}x${canvas.height}`, icon: FileText },
      { label: "Layers", value: `${nodes.length}`, icon: ImageIcon },
      { label: "Text Blocks", value: `${nodes.filter((node) => node.type === "text").length}`, icon: Type },
    ],
    [canvas.width, canvas.height, nodes]
  );

  return (
    <div className="space-y-6">
      <EditorHeader
        onExport={handleExport}
        onSaveProject={handleSaveProject}
        onOpenAssets={() => setAssetOpen(true)}
        onOpenTemplates={() => setTemplatesOpen(true)}
      />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr] xl:grid-cols-[220px_1fr_320px]">
        <ToolRail
          activeTool={tool}
          onToolChange={(value) => dispatch(setTool(value as typeof tool))}
          onAddText={handleAddText}
          onUploadImage={handleUploadClick}
          onOpenAssets={() => setAssetOpen(true)}
          onOpenTemplates={() => setTemplatesOpen(true)}
        />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-3">
            {infoCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white/80 p-3 shadow-soft">
                  <div className="rounded-lg bg-ink/10 p-2">
                    <Icon className="h-4 w-4 text-ink/60" />
                  </div>
                  <div>
                    <p className="text-xs text-ink/60">{card.label}</p>
                    <p className="text-sm font-semibold">{card.value}</p>
                  </div>
                </div>
              );
            })}
            {exportUrl && (
              <div className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white/80 px-4 py-2 text-sm shadow-soft">
                <span className="text-ink/60">Latest export:</span>
                <a className="font-semibold text-ink underline" href={exportUrl} target="_blank" rel="noreferrer">
                  Open file
                </a>
              </div>
            )}
          </div>
          <EditorCanvas stageRef={stageRef} />
        </div>

        <div className="space-y-4">
          <Tabs defaultValue="properties">
            <TabsList className="w-full">
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="layers">Layers</TabsTrigger>
              <TabsTrigger value="metadata">Metadata</TabsTrigger>
            </TabsList>
            <TabsContent value="properties">
              <PropertiesPanel />
            </TabsContent>
            <TabsContent value="layers">
              <LayersPanel />
            </TabsContent>
            <TabsContent value="metadata">
              <MetadataPanel />
            </TabsContent>
          </Tabs>
          <div className="rounded-xl border border-ink/10 bg-white/70 p-4 text-sm text-ink/60">
            {saving ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving project...
              </div>
            ) : (
              "Autosave enabled: remember to export before sharing."
            )}
          </div>
        </div>
      </div>

      <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />

      <AssetSheet open={assetOpen} onOpenChange={setAssetOpen} onInsertAsset={handleInsertAsset} />
      <GridTemplateDialog open={templatesOpen} onOpenChange={setTemplatesOpen} onSelect={handleTemplateSelect} />
    </div>
  );
}
