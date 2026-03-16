import { z } from "zod";

import type { NpmPackageName } from "@/types/npm-package-name";

import { validateNpmPackageName } from "@/utils/validate-npm-package-name";

export const NpmPackageNameSchema = z
  .custom<NpmPackageName>()
  .superRefine((value, ctx) => {
    const validationResult = validateNpmPackageName(value);
    const { warnings, errors } = validationResult;

    if (warnings && warnings.length > 0) {
      for (const warning of warnings) {
        ctx.addIssue({
          message: warning,
          code: "custom",
          input: value,
        });
      }
    }

    if (errors && errors.length > 0) {
      for (const error of errors) {
        ctx.addIssue({
          message: error,
          code: "custom",
          input: value,
        });
      }
    }
  });
