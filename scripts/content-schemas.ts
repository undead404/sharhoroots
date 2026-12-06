import type { Root } from "mdast";
import type { ContentEntityType } from "./frontmatter-validation";

export interface SchemaViolation {
  line?: number;
  message: string;
}

export interface ContentSchema {
  // The array also defines the canonical relative order.
  sections: readonly { heading: string; required?: boolean }[];
  allowOtherSections: boolean;
  uniqueSections: boolean;
  requireSectionContent?: boolean;
  enforceHeadingHierarchy?: boolean;
  forbiddenHeadings?: readonly string[];
  validate?: (tree: Root) => readonly SchemaViolation[];
}

export const contentSchemas: Partial<Record<ContentEntityType, ContentSchema>> =
  {
    AdministrativeArea: {
      sections: [
        { heading: "Переписи та ревізії" },
        { heading: "Дотичні фонди" },
        { heading: "Дотичні справи" },
        { heading: "Історія" },
        { heading: "Посилання та література" },
      ],
      allowOtherSections: false,
      uniqueSections: true,
      requireSectionContent: true,
      enforceHeadingHierarchy: true,
      forbiddenHeadings: ["Примітки"],
    },
  };
