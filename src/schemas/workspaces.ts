import { z } from "zod";

import { OldNpmPackageNameSchema } from "@/schemas/npm-package-name";

export const WorkspacesSchema = z.array(z.string());

export type Workspaces = z.infer<typeof WorkspacesSchema>;

export const BunWorkspacesSchema = z.union([
  WorkspacesSchema,
  z.object({
    catalogs: z
      .record(z.string(), z.record(OldNpmPackageNameSchema, z.string()))
      .optional(),
    catalog: z.record(OldNpmPackageNameSchema, z.string()).optional(),
    packages: WorkspacesSchema,
  }),
]);

export type BunWorkspaces = z.infer<typeof BunWorkspacesSchema>;
