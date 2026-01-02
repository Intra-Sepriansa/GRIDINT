import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CanvasSettings, EditorNode, GridSettings } from "@/types/editor";

export type EditorState = {
  canvas: CanvasSettings;
  grid: GridSettings;
  nodes: EditorNode[];
  selectedId: string | null;
  tool: "select" | "image" | "text" | "grid" | "crop";
  history: {
    past: EditorNode[][];
    future: EditorNode[][];
  };
};

const initialState: EditorState = {
  canvas: {
    width: 1200,
    height: 800,
    background: "#f5f0e6",
  },
  grid: {
    enabled: true,
    size: 40,
    gap: 16,
    snap: true,
  },
  nodes: [],
  selectedId: null,
  tool: "select",
  history: {
    past: [],
    future: [],
  },
};

const cloneNodes = (nodes: EditorNode[]) => JSON.parse(JSON.stringify(nodes)) as EditorNode[];

const pushHistory = (state: EditorState) => {
  state.history.past.push(cloneNodes(state.nodes));
  if (state.history.past.length > 40) {
    state.history.past.shift();
  }
  state.history.future = [];
};

const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    setTool(state, action: PayloadAction<EditorState["tool"]>) {
      state.tool = action.payload;
    },
    setCanvas(state, action: PayloadAction<Partial<CanvasSettings>>) {
      state.canvas = { ...state.canvas, ...action.payload };
    },
    setGrid(state, action: PayloadAction<Partial<GridSettings>>) {
      state.grid = { ...state.grid, ...action.payload };
    },
    addNode(state, action: PayloadAction<EditorNode>) {
      pushHistory(state);
      state.nodes.push(action.payload);
      state.selectedId = action.payload.id;
    },
    updateNode(state, action: PayloadAction<{ id: string; changes: Partial<EditorNode> }>) {
      const index = state.nodes.findIndex((node) => node.id === action.payload.id);
      if (index === -1) return;
      pushHistory(state);
      state.nodes[index] = { ...state.nodes[index], ...action.payload.changes };
    },
    updateNodesBulk(state, action: PayloadAction<EditorNode[]>) {
      pushHistory(state);
      state.nodes = action.payload;
    },
    removeNode(state, action: PayloadAction<string>) {
      pushHistory(state);
      state.nodes = state.nodes.filter((node) => node.id !== action.payload);
      if (state.selectedId === action.payload) {
        state.selectedId = null;
      }
    },
    selectNode(state, action: PayloadAction<string | null>) {
      state.selectedId = action.payload;
    },
    reorderNode(state, action: PayloadAction<{ id: string; direction: "up" | "down" }>) {
      const index = state.nodes.findIndex((node) => node.id === action.payload.id);
      if (index === -1) return;
      const nextIndex = action.payload.direction === "up" ? index + 1 : index - 1;
      if (nextIndex < 0 || nextIndex >= state.nodes.length) return;
      pushHistory(state);
      const nodes = [...state.nodes];
      const [item] = nodes.splice(index, 1);
      nodes.splice(nextIndex, 0, item);
      state.nodes = nodes;
    },
    toggleVisibility(state, action: PayloadAction<string>) {
      const node = state.nodes.find((item) => item.id === action.payload);
      if (!node) return;
      pushHistory(state);
      node.visible = !node.visible;
    },
    toggleLock(state, action: PayloadAction<string>) {
      const node = state.nodes.find((item) => item.id === action.payload);
      if (!node) return;
      pushHistory(state);
      node.locked = !node.locked;
    },
    undo(state) {
      const prev = state.history.past.pop();
      if (!prev) return;
      state.history.future.unshift(cloneNodes(state.nodes));
      state.nodes = prev;
    },
    redo(state) {
      const next = state.history.future.shift();
      if (!next) return;
      state.history.past.push(cloneNodes(state.nodes));
      state.nodes = next;
    },
    hydrateEditor(state, action: PayloadAction<{ canvas: CanvasSettings; nodes: EditorNode[] }>) {
      state.canvas = action.payload.canvas;
      state.nodes = action.payload.nodes;
      state.selectedId = null;
      state.tool = "select";
      state.history = { past: [], future: [] };
    },
    resetEditor(state) {
      state.nodes = [];
      state.selectedId = null;
      state.history = { past: [], future: [] };
    },
  },
});

export const {
  setTool,
  setCanvas,
  setGrid,
  addNode,
  updateNode,
  updateNodesBulk,
  removeNode,
  selectNode,
  reorderNode,
  toggleVisibility,
  toggleLock,
  undo,
  redo,
  hydrateEditor,
  resetEditor,
} = editorSlice.actions;

export default editorSlice.reducer;
