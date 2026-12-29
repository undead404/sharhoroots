const sharedSections = [
  "Дотичні фонди",
  "Дотичні справи",
  "Історія",
  "Посилання та література",
];
const territoryHeading = "Територія";

export interface ContentSchema {
  readonly sections: readonly string[];
  readonly requiredSections?: readonly string[];
}

// Keys are the first directory below content/. Sections are in canonical order.
export const contentSchemas: ReadonlyMap<string, ContentSchema> = new Map([
  [
    "administrative-division",
    {
      sections: [
        "Актові записи (РАЦС)",
        "Переписи та ревізії",
        ...sharedSections,
      ],
    },
  ],
  ["organization", { sections: sharedSections }],
  [
    "registrar",
    {
      sections: [
        territoryHeading,
        "Метричні книги",
        "Актові записи (РАЦС)",
        "Сповідні розписи",
        "Переписи та ревізії",
        "Погосподарські книги",
        ...sharedSections,
      ],
      requiredSections: [territoryHeading],
    },
  ],
  [
    "settlement",
    {
      sections: [
        "Реєстратори",
        "Адміністративна належність",
        "Переписи та ревізії",
        "Історія",
        "Дотичні фонди",
        "Дотичні справи",
        "Посилання та література",
      ],
    },
  ],
]);
