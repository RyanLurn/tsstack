import { z } from "zod";

import type {
  NewNpmPackageName,
  OldNpmPackageName,
} from "@/types/npm/npm-package-name";

import { validateNpmPackageName } from "@/utils/validate-npm-package-name";

export const OldNpmPackageNameSchema = z
  .custom<OldNpmPackageName>()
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

export const NewNpmPackageNameSchema = z
  .custom<NewNpmPackageName>()
  .superRefine((value, ctx) => {
    const validationResult = validateNpmPackageName(value);
    const { errors } = validationResult;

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
