/* eslint-disable perfectionist/sort-objects */

import { z } from "zod";

import { NpmPackageNameSchema } from "@/schemas/npm-package-name";

export const PackageJsonSchema = z.object({
  name: NpmPackageNameSchema,
  type: z.enum(["module", "commonjs"]).optional(),
  private: z.boolean().optional(),
});

export type PackageJson = z.infer<typeof PackageJsonSchema>;
