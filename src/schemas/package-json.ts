/* eslint-disable perfectionist/sort-objects */

import { z } from "zod";

export const PackageJsonSchema = z.object({
  name: z.string(),
  type: z.enum(["module", "commonjs"]).optional(),
  private: z.boolean().optional(),
});

export type PackageJson = z.infer<typeof PackageJsonSchema>;
