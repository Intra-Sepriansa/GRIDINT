import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";

export type Asset = {
  id: string;
  name: string;
  path: string;
  mimeType: string;
  size: number;
  tags: string[];
  createdAt: string;
};

export type Project = {
  id: string;
  name: string;
  canvas: Record<string, unknown>;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type ExportPayload = {
  name: string;
  format: "png" | "jpg" | "pdf";
  dataUrl: string;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes: ["Assets", "Projects"],
  endpoints: (builder) => ({
    getAssets: builder.query<Asset[], void>({
      query: () => "/api/assets",
      providesTags: ["Assets"],
    }),
    uploadAsset: builder.mutation<Asset, FormData>({
      query: (body) => ({
        url: "/api/assets",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Assets"],
    }),
    getProjects: builder.query<Project[], void>({
      query: () => "/api/projects",
      providesTags: ["Projects"],
    }),
    getProject: builder.query<Project, string>({
      query: (id) => `/api/projects/${id}`,
      providesTags: ["Projects"],
    }),
    createProject: builder.mutation<Project, Partial<Project>>({
      query: (body) => ({
        url: "/api/projects",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Projects"],
    }),
    updateProject: builder.mutation<Project, { id: string; body: Partial<Project> }>({
      query: ({ id, body }) => ({
        url: `/api/projects/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Projects"],
    }),
    deleteProject: builder.mutation<{ ok: boolean }, string>({
      query: (id) => ({
        url: `/api/projects/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Projects"],
    }),
    exportProject: builder.mutation<{ url: string; format: string }, ExportPayload>({
      query: (body) => ({
        url: "/api/exports",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetAssetsQuery,
  useUploadAssetMutation,
  useGetProjectsQuery,
  useGetProjectQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  useExportProjectMutation,
} = api;
