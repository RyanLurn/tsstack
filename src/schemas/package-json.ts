/* eslint-disable perfectionist/sort-objects */

import { z } from "zod";

import { NewNpmPackageNameSchema } from "@/schemas/npm-package-name";
import { BunWorkspacesSchema } from "@/schemas/workspaces";
import { SemverSchema } from "@/schemas/semver";

export const PackageJsonSchema = z.object({
  name: NewNpmPackageNameSchema,
  version: SemverSchema.optional(),
  type: z.enum(["module", "commonjs"]).optional(),
  private: z.boolean().optional(),
  workspaces: BunWorkspacesSchema.optional(),
});

export type PackageJson = z.infer<typeof PackageJsonSchema>;
