import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Metadata = {
  source: string;
  date: string;
  notes: string;
};

type ProjectState = {
  id: string | null;
  name: string;
  metadata: Metadata;
};

const initialState: ProjectState = {
  id: null,
  name: "Untitled Report",
  metadata: {
    source: "",
    date: new Date().toISOString().slice(0, 10),
    notes: "",
  },
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    setProject(state, action: PayloadAction<Partial<ProjectState>>) {
      return { ...state, ...action.payload };
    },
    setProjectName(state, action: PayloadAction<string>) {
      state.name = action.payload;
    },
    setMetadata(state, action: PayloadAction<Partial<Metadata>>) {
      state.metadata = { ...state.metadata, ...action.payload };
    },
    resetProject() {
      return initialState;
    },
  },
});

export const { setProject, setProjectName, setMetadata, resetProject } = projectSlice.actions;
export default projectSlice.reducer;
