import { z } from "zod";

export const WorkspacesSchema = z.array(z.string());

export type Workspaces = z.infer<typeof WorkspacesSchema>;

export const BunWorkspacesSchema = z.union([
  WorkspacesSchema,
  z.object({
    catalogs: z.record(z.string(), z.record(z.string(), z.string())).optional(),
    catalog: z.record(z.string(), z.string()).optional(),
    packages: WorkspacesSchema,
  }),
]);

export type BunWorkspaces = z.infer<typeof BunWorkspacesSchema>;
