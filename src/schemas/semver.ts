import { validRange, valid } from "semver";
import { z } from "zod";

import type { SemverRange, Semver } from "@/types/npm/semver";

export const SemverSchema = z.custom<Semver>(
  (value) => {
    if (typeof value !== "string") {
      return false;
    }

    if (valid(value) === null) {
      return false;
    }

    return true;
  },
  { error: "Invalid semver" }
);

export const SemverRangeSchema = z.custom<SemverRange>(
  (value) => {
    if (typeof value !== "string") {
      return false;
    }

    if (validRange(value) === null) {
      return false;
    }

    return true;
  },
  { error: "Invalid semver range" }
);
