import matter from "gray-matter";
import { JSON_SCHEMA, load } from "js-yaml";
import { schemaOrgTypes } from "../quartz/schemaOrgTypes";

const validSchemaOrgTypes = new Set<string>(schemaOrgTypes);

export type ContentEntityType = (typeof schemaOrgTypes)[number];

export function isContentEntityType(
  value: unknown,
): value is ContentEntityType {
  return typeof value === "string" && validSchemaOrgTypes.has(value);
}

export function parseContentYaml(source: string): unknown {
  return load(source, { schema: JSON_SCHEMA });
}

export function validateFrontmatter(
  filePath: string,
  contents: string,
): string | undefined {
  try {
    const { data } = matter(contents, {
      engines: {
        yaml: (source) => parseContentYaml(source) as object,
      },
    });

    const errors: string[] = [];
    if (typeof data.title !== "string" || data.title.trim() === "") {
      errors.push("title must be a nonempty string");
    }
    if (!isContentEntityType(data.type)) {
      errors.push(
        `type must be a supported Schema.org type (${schemaOrgTypes.join(", ")})`,
      );
    }

    return errors.length > 0 ? `${filePath}: ${errors.join("; ")}` : undefined;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return `${filePath}: ${message}`;
  }
}
