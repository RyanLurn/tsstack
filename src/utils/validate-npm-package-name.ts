import { builtinModules } from "@/constants/builtin-modules";

const scopedPackagePattern = /^(?:@([^/]+?)[/])?([^/]+?)$/;
const exclusionList = ["node_modules", "favicon.ico"];

interface ValidationResult {
  validForNewPackages: boolean;
  validForOldPackages: boolean;
  warnings?: string[];
  errors?: string[];
}

export function validateNpmPackageName(name: unknown): ValidationResult {
  const warnings: string[] = [];
  const errors: string[] = [];

  if (name === null) {
    errors.push("name cannot be null");
    return done(warnings, errors);
  }

  if (name === undefined) {
    errors.push("name cannot be undefined");
    return done(warnings, errors);
  }

  if (typeof name !== "string") {
    errors.push("name must be a string");
    return done(warnings, errors);
  }

  if (!name.length) {
    errors.push("name length must be greater than zero");
  }

  if (name.startsWith(".")) {
    errors.push("name cannot start with a period");
  }

  if (name.startsWith("-")) {
    errors.push("name cannot start with a hyphen");
  }

  if (name.startsWith("_")) {
    errors.push("name cannot start with an underscore");
  }

  if (name.trim() !== name) {
    errors.push("name cannot contain leading or trailing spaces");
  }

  for (const excludedName of exclusionList) {
    if (name.toLowerCase() === excludedName) {
      errors.push(`${excludedName} is not a valid package name`);
    }
  }

  // Warnings for names that used to be valid

  if (builtinModules.includes(name.toLowerCase())) {
    warnings.push(`${name} is a core module name`);
  }

  if (name.length > 214) {
    warnings.push("name can no longer contain more than 214 characters");
  }

  if (name.toLowerCase() !== name) {
    warnings.push("name can no longer contain capital letters");
  }

  if (/[~'!()*]/.test(name.split("/").at(-1) ?? "")) {
    warnings.push('name can no longer contain special characters ("~\'!()*")');
  }

  if (encodeURIComponent(name) !== name) {
    // Maybe it's a scoped package name, like @user/package
    const nameMatch = name.match(scopedPackagePattern);
    if (nameMatch) {
      const [, user = "", pkg = ""] = nameMatch;

      if (pkg.startsWith(".")) {
        errors.push("name cannot start with a period");
      }

      if (
        encodeURIComponent(user) === user &&
        encodeURIComponent(pkg) === pkg
      ) {
        return done(warnings, errors);
      }
    }

    errors.push("name can only contain URL-friendly characters");
  }

  return done(warnings, errors);
}

function done(warnings: string[], errors: string[]): ValidationResult {
  const result: ValidationResult = {
    validForNewPackages: errors.length === 0 && warnings.length === 0,
    validForOldPackages: errors.length === 0,
    ...(warnings.length > 0 && { warnings }),
    ...(errors.length > 0 && { errors }),
  };
  return result;
}
