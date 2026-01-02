import { configureStore } from "@reduxjs/toolkit";
import editorReducer from "@/store/editorSlice";
import projectReducer from "@/store/projectSlice";
import { api } from "@/store/api";

export const store = configureStore({
  reducer: {
    editor: editorReducer,
    project: projectReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
