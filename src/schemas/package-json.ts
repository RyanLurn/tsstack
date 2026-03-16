/* eslint-disable perfectionist/sort-objects */

import { z } from "zod";

import { PackageJsonNameSchema } from "@/schemas/npm-package-name";
import { BunWorkspacesSchema } from "@/schemas/workspaces";

export const PackageJsonSchema = z.object({
  name: PackageJsonNameSchema,
  type: z.enum(["module", "commonjs"]).optional(),
  private: z.boolean().optional(),
  workspaces: BunWorkspacesSchema.optional(),
});

export type PackageJson = z.infer<typeof PackageJsonSchema>;
