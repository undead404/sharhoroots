import assert from "node:assert/strict";
import test from "node:test";
import { validateContentSchema } from "./content-schema-validation";

const file = "content/administrative-division/example.md";
const frontmatter = "---\ntitle: Приклад\ntype: AdministrativeArea\n---\n";
const sharedSections = [
  "Дотичні фонди",
  "Дотичні справи",
  "Історія",
  "Посилання та література",
];
const withSections = (...headings: string[]) =>
  headings.map((heading) => `## ${heading}\n\nТекст.\n`).join("\n");
const expectedSections = {
  "administrative-division": [
    "Актові записи (РАЦС)",
    "Переписи та ревізії",
    ...sharedSections,
  ],
  organization: sharedSections,
  registrar: [
    "Територія",
    "Метричні книги",
    "Актові записи (РАЦС)",
    "Сповідні розписи",
    "Переписи та ревізії",
    "Погосподарські книги",
    ...sharedSections,
  ],
  settlement: [
    "Реєстратори",
    "Адміністративна належність",
    "Переписи та ревізії",
    "Історія",
    "Дотичні фонди",
    "Дотичні справи",
    "Посилання та література",
  ],
};

const introductions = {
  "introductory prose": "Вступ.\n",
  "title and map in the introduction": "# Назва\n\n![[мапа.png]]\n",
};

const validBodies = {
  "one optional section": withSections("Посилання та література"),
  "several optional sections in order": withSections(
    "Дотичні фонди",
    "Дотичні справи",
    "Посилання та література",
  ),
  "arbitrary subsections and nested levels":
    "## Історія\n\n### Місцеві відомості\n\n#### Документ\n\nТекст.\n\n### Інший підрозділ\n\nТекст.\n",
  "content only in a subsection": "## Історія\n\n### 1885\n\nТекст.\n",
  "a table as the only content":
    "## Дотичні справи\n\n| Рік | Шифр |\n| --- | --- |\n| 1799 | 12 |\n",
  "a list as the only content": "## Історія\n\n- Текст.\n",
  "a nominal list and table in history":
    "## Історія\n\n### 1799\n\n- Іван Петренко\n\n| Ім’я | Посада |\n| --- | --- |\n| Іван Петренко | Учитель |\n",
  "a Markdown image as the only content": "## Історія\n\n![](мапа.png)\n",
  "an Obsidian image embed as the only content":
    "## Історія\n\n![[мапа.png]]\n",
  "an HTML image as the only content":
    '## Історія\n\n<img src="map.png" alt="Мапа">\n',
  "fenced heading examples":
    "## Історія\n\n```markdown\n## Вибори\n#### Приклад\n```\n",
  "headings in footnote definitions":
    "## Історія\n\nТекст.[^архів]\n\n[^архів]: Джерело.\n\n    ## Примітки\n",
  "Setext and formatted ATX headings":
    "Історія\n-------\n\nТекст.\n\n## **Посилання та література** ##\n\nТекст.\n",
  "headings inside HTML and Obsidian comments":
    "## Історія\n\n<!--\n## Вибори\n-->\n\n%%\n#### Заголовок\n%%\n\nТекст.\n",
};

const invalidBodies = {
  "unrecognized heading": [
    "## Виборча комісія 1918 року\n\nТекст.",
    /Unrecognized H2.*«Виборча комісія 1918 року».*Дотичні фонди/,
  ],
  "extra heading wording": [
    "## Історія 1800 року\n\nТекст.",
    /Unrecognized H2.*«Історія 1800 року»/,
  ],
  "duplicate H2": [
    withSections("Історія", "Історія"),
    /Duplicate H2.*«Історія»/,
  ],
  "wrong relative order": [
    withSections("Посилання та література", "Історія"),
    /«Історія» is out of order.*precede «Посилання та література»/,
  ],
  "empty section": ["## Історія\n\n", /Empty section «Історія»/],
  "only comments and headings": [
    "## Історія\n\n<!-- Поки порожньо -->\n\n### Підрозділ\n\n%% Коментар %%\n\n<!-- А --> <!-- Б -->\n",
    /Empty section «Історія»/,
  ],
  "only a footnote definition": [
    "## Історія\n\n[^архів]: Джерело.",
    /Empty section «Історія»/,
  ],
  "orphan H3": [
    "# Допустима назва\n\n### Деталі\n\nТекст.",
    /H3 heading «Деталі» must be inside an H2 section/,
  ],
  "orphan H3 following a new H1": [
    "## Історія\n\nТекст.\n\n# Назва\n\n### Деталі\n\nТекст.",
    /H3 heading «Деталі» must be inside an H2 section/,
  ],
  "only an HTML anchor": [
    '## Історія\n\n<a id="old-heading"></a>',
    /Empty section «Історія»/,
  ],
  "heading jump": [
    "## Історія\n\n#### Деталі\n\nТекст.",
    /H4 heading «Деталі» skips a heading level.*H3/,
  ],
  "heading jump after moving back up": [
    "## Історія\n\n### Рік\n\n#### Документ\n\n### Інший рік\n\n##### Деталі\n\nТекст.",
    /H5 heading «Деталі» skips a heading level.*H4/,
  ],
  "manual notes H2": [
    withSections("Примітки"),
    /Authored heading «Примітки» is prohibited/,
  ],
  "manual notes H3": [
    "## Історія\n\n### Примітки\n\nТекст.",
    /Authored heading «Примітки» is prohibited/,
  ],
  "visible heading inside a block quote": [
    "> ## Вибори\n>\n> Текст.",
    /Unrecognized H2.*«Вибори»/,
  ],
} as const;

for (const [directory, sections] of Object.entries(expectedSections)) {
  const file = `content/${directory}/example.md`;
  const requiresTerritory = directory === "registrar";
  const requiredBody = requiresTerritory
    ? withSections("Територія") + "\n"
    : "";

  for (const [name, introduction] of Object.entries(introductions)) {
    test(`${directory} accepts ${name}`, () => {
      assert.deepEqual(
        validateContentSchema(
          file,
          frontmatter + introduction + "\n" + requiredBody,
        ),
        {
          directory,
          errors: [],
        },
      );
    });
  }

  for (const [name, body] of Object.entries(validBodies)) {
    test(`${directory} accepts ${name}`, () => {
      assert.deepEqual(
        validateContentSchema(file, frontmatter + requiredBody + body),
        {
          directory,
          errors: [],
        },
      );
    });
  }

  for (const [name, [body, expected]] of Object.entries(invalidBodies)) {
    test(`${directory} rejects ${name}`, () => {
      const { errors } = validateContentSchema(
        file,
        frontmatter + requiredBody + body,
      );
      assert.equal(errors.length, 1);
      assert.ok(errors[0].startsWith(file + ":"));
      assert.match(errors[0], new RegExp(`:\\d+ \\[${directory}\\]`));
      assert.match(errors[0], expected);
    });
  }

  test(`${directory} validates every subset in canonical order`, () => {
    const subsets = sections.reduce<string[][]>(
      (subsets, heading) => [
        ...subsets,
        ...subsets.map((subset) => [...subset, heading]),
      ],
      [[]],
    );
    for (const subset of subsets) {
      const errors =
        requiresTerritory && !subset.includes("Територія")
          ? [`${file} [registrar] Missing required H2 section «Територія».`]
          : [];
      assert.deepEqual(
        validateContentSchema(file, withSections(...subset)),
        { directory, errors },
        subset.join(" → "),
      );
    }
  });

  test(`${directory} rejects headings outside its whitelist`, () => {
    for (const heading of [
      "Іменні списки",
      "Парафія",
      "Юрисдикція",
      "Приписані поселення",
      "Територія реєстрації",
      "Територія",
      "Адміністративний поділ",
      "Адміністративна належність",
      "Реєстратори",
      "Метричні книги",
      "Актові записи (РАЦС)",
      "Сповідні розписи",
      "Переписи та ревізії",
      "Погосподарські книги",
      "Інші документи",
      "Настоятелі",
      "Викладачі",
      "Архітектура",
      "Господарство",
      "Географія",
      "Походження назви",
      "Кладовища",
      "Див. також",
      "Спільноти місцевих",
    ].filter((heading) => !sections.includes(heading))) {
      const { errors } = validateContentSchema(
        file,
        requiredBody + withSections(heading),
      );
      assert.equal(errors.length, 1, heading);
      assert.ok(errors[0].includes(`Unrecognized H2 heading «${heading}»`));
    }
  });
}

test("reports the line in the source, including frontmatter", () => {
  const contents = frontmatter + "\nВступ.\n\nВибори\n------\n\nТекст.\n";
  assert.ok(
    validateContentSchema(file, contents).errors[0].startsWith(`${file}:8 `),
  );
});

test("exempts only the registrar collection root from the registrar schema", () => {
  const body = frontmatter + withSections("Інше");
  assert.deepEqual(validateContentSchema("content/registrar/index.md", body), {
    errors: [],
  });
  for (const path of [
    "content/registrar/church.md",
    "content/registrar/sub/index.md",
  ]) {
    const { errors } = validateContentSchema(path, body);
    assert.ok(
      errors.some((error) => error.includes("«Територія»")),
      path,
    );
  }
});

test("skips root files and unregistered directories", () => {
  for (const file of [
    "content/index.md",
    "content/archive/example.md",
    "content/registrar-old/example.md",
    "content/constructor/registrar/example.md",
    "outside/registrar/example.md",
    "content/registrar/example.txt",
  ]) {
    assert.deepEqual(
      validateContentSchema(file, frontmatter + withSections("Інше")),
      { errors: [] },
    );
  }
});

test("only settlements place history before related fonds and cases", () => {
  for (const directory of Object.keys(expectedSections)) {
    const file = `content/${directory}/example.md`;
    const prefix = directory === "registrar" ? ["Територія"] : [];
    for (const archivalHeading of ["Дотичні фонди", "Дотичні справи"]) {
      const [first, second] =
        directory === "settlement"
          ? [archivalHeading, "Історія"]
          : ["Історія", archivalHeading];
      const { errors } = validateContentSchema(
        file,
        frontmatter + withSections(...prefix, first, second),
      );
      assert.equal(errors.length, 1);
      assert.ok(
        errors[0].includes(
          `Section «${second}» is out of order. It must precede «${first}».`,
        ),
      );
    }
  }
});

test("settlement rejects the other directories' archival order with all sections present", () => {
  const file = "content/settlement/example.md";
  const body = withSections(
    "Реєстратори",
    "Адміністративна належність",
    "Переписи та ревізії",
    "Дотичні фонди",
    "Дотичні справи",
    "Історія",
    "Посилання та література",
  );
  const { errors } = validateContentSchema(file, frontmatter + body);
  assert.equal(errors.length, 1);
  assert.match(
    errors[0],
    /Section «Історія» is out of order\. It must precede «Дотичні справи»/,
  );
});

test("the containing directory determines the schema for the same semantic type", () => {
  const article =
    '---\ntype: "Organization"\n---\n' +
    withSections("Територія", "Метричні книги");
  assert.deepEqual(
    validateContentSchema("content/registrar/subdirectory/example.md", article),
    {
      directory: "registrar",
      errors: [],
    },
  );
  const { directory, errors } = validateContentSchema(
    "content/organization/example.md",
    article,
  );
  assert.equal(directory, "organization");
  assert.match(
    errors.join("\n"),
    /\[organization\] Unrecognized H2 heading «Метричні книги»/,
  );
});

test("registrar requires territorial coverage to be first, unique, and nonempty", () => {
  const file = "content/registrar/example.md";
  for (const [body, expected] of [
    [
      withSections("Метричні книги", "Територія"),
      /Section «Територія» is out of order.*precede «Метричні книги»/,
    ],
    [
      withSections("Територія", "Територія"),
      /Duplicate H2 heading «Територія»/,
    ],
    [
      "## Територія\n",
      /Empty section «Територія».*Add content to this required section/,
    ],
    [
      "## Історія\n\n### Територія\n\nТекст.\n",
      /Missing required H2 section «Територія»/,
    ],
  ] as const) {
    const { errors } = validateContentSchema(file, frontmatter + body);
    assert.equal(errors.length, 1);
    assert.match(errors[0], expected);
  }
});

test("changing a registrar's semantic type leaves its structural rules intact", () => {
  const registrar = "content/registrar/example.md";
  const body = withSections(
    "Територія",
    "Актові записи (РАЦС)",
    "Погосподарські книги",
  );
  for (const type of [
    "Organization",
    "GovernmentOrganization",
    "PlaceOfWorship",
    "Place",
  ]) {
    const yaml = frontmatter.replace("AdministrativeArea", type);
    assert.deepEqual(validateContentSchema(registrar, yaml + body), {
      directory: "registrar",
      errors: [],
    });
    assert.match(
      validateContentSchema(
        registrar,
        yaml + withSections("Територія", "Парафія"),
      ).errors[0],
      /\[registrar\] Unrecognized H2/,
    );
  }
});

test("religious registrars can use metrical books and confession registers without civil inventories", () => {
  const yaml = frontmatter.replace("AdministrativeArea", "PlaceOfWorship");
  const body = withSections("Територія", "Метричні книги", "Сповідні розписи");
  assert.deepEqual(
    validateContentSchema("content/registrar/example.md", yaml + body),
    {
      directory: "registrar",
      errors: [],
    },
  );
});

test("enforces structure with missing, malformed, or unsupported types", () => {
  for (const yaml of [
    frontmatter.replace("AdministrativeArea", "[AdministrativeArea"),
    frontmatter.replace("AdministrativeArea", "[AdministrativeArea]"),
    frontmatter.replace("AdministrativeArea", "AdministrativeAreas"),
    frontmatter.replace("type: AdministrativeArea\n", ""),
    "",
  ]) {
    const result = validateContentSchema(file, yaml + withSections("Інше"));
    assert.equal(result.directory, "administrative-division");
    assert.match(
      result.errors[0],
      /\[administrative-division\] Unrecognized H2/,
    );
    assert.deepEqual(
      validateContentSchema(file, yaml + withSections("Історія")).errors,
      [],
    );
  }
});

test("ignores heading-like text in frontmatter", () => {
  const contents = frontmatter.replace(
    "title: Приклад",
    "title: Приклад\ndescription: |\n  ## Приклад\n  ### Підрозділ",
  );
  assert.deepEqual(validateContentSchema(file, contents).errors, []);
});
