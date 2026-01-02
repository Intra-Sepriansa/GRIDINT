export type NodeType = "image" | "text";

export type ImageFilters = {
  brightness: number;
  contrast: number;
  saturation: number;
};

export type EditorNode = {
  id: string;
  type: NodeType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  src?: string;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fill?: string;
  align?: "left" | "center" | "right";
  filters?: ImageFilters;
  fit?: "cover" | "stretch";
};

export type CanvasSettings = {
  width: number;
  height: number;
  background: string;
};

export type GridSettings = {
  enabled: boolean;
  size: number;
  gap: number;
  snap: boolean;
};
