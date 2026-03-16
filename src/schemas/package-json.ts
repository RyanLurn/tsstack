/* eslint-disable perfectionist/sort-objects */

import { z } from "zod";

import { NewNpmPackageNameSchema } from "@/schemas/npm-package-name";
import { BunWorkspacesSchema } from "@/schemas/workspaces";

export const PackageJsonSchema = z.object({
  name: NewNpmPackageNameSchema,
  type: z.enum(["module", "commonjs"]).optional(),
  private: z.boolean().optional(),
  workspaces: BunWorkspacesSchema.optional(),
});

export type PackageJson = z.infer<typeof PackageJsonSchema>;
