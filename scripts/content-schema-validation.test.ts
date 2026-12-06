import assert from "node:assert/strict";
import test from "node:test";
import { validateContentSchema } from "./content-schema-validation";

const file = "content/administrative-division/example.md";
const frontmatter = "---\ntitle: Приклад\ntype: AdministrativeArea\n---\n";
const sections = [
  "Переписи та ревізії",
  "Дотичні фонди",
  "Дотичні справи",
  "Історія",
  "Посилання та література",
];
const withSections = (...headings: string[]) =>
  headings.map((heading) => `## ${heading}\n\nТекст.\n`).join("\n");

const validBodies = {
  "introductory prose": "Вступ.\n",
  "title and map in the introduction": "# Назва\n\n![[мапа.png]]\n",
  "all sections in order": withSections(...sections),
  "one optional section": withSections("Посилання та література"),
  "several optional sections in order": withSections(
    "Переписи та ревізії",
    "Дотичні справи",
    "Історія",
  ),
  "arbitrary subsections and nested levels":
    "## Історія\n\n### Місцеві відомості\n\n#### Документ\n\nТекст.\n\n### Інший підрозділ\n\nТекст.\n",
  "content only in a subsection":
    "## Історія\n\n### 1885: адміністративний поділ\n\nТекст.\n",
  "a table as the only content":
    "## Дотичні справи\n\n| Рік | Шифр |\n| --- | --- |\n| 1799 | 12 |\n",
  "a list as the only content": "## Історія\n\n- Текст.\n",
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
    "Дотичні справи\n---------------\n\nТекст.\n\n## **Історія** ##\n\nТекст.\n",
  "headings inside HTML and Obsidian comments":
    "## Історія\n\n<!--\n## Вибори\n-->\n\n%%\n#### Заголовок\n%%\n\nТекст.\n",
};

for (const [name, body] of Object.entries(validBodies)) {
  test(`accepts ${name}`, () => {
    assert.deepEqual(validateContentSchema(file, frontmatter + body), {
      type: "AdministrativeArea",
      errors: [],
    });
  });
}

const invalidBodies = {
  "unrecognized heading": [
    "## Виборча комісія 1918 року\n\nТекст.",
    /Unrecognized H2.*«Виборча комісія 1918 року».*Переписи та ревізії/,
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
    withSections("Історія", "Дотичні справи"),
    /«Дотичні справи» is out of order.*precede «Історія»/,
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

for (const [name, [body, expected]] of Object.entries(invalidBodies)) {
  test(`rejects ${name}`, () => {
    const { errors } = validateContentSchema(file, frontmatter + body);
    assert.equal(errors.length, 1);
    assert.ok(errors[0].startsWith(file + ":"));
    assert.match(errors[0], /:\d+ \[AdministrativeArea\]/);
    assert.match(errors[0], expected);
  });
}

test("reports the line in the source, including frontmatter", () => {
  const contents = frontmatter + "\nВступ.\n\nВибори\n------\n\nТекст.\n";
  assert.ok(
    validateContentSchema(file, contents).errors[0].startsWith(`${file}:8 `),
  );
});

test("skips other entity types and allows a valid type correction", () => {
  const contents =
    frontmatter.replace("AdministrativeArea", "Place") + withSections("Інше");
  assert.deepEqual(
    validateContentSchema(file, contents, () => [frontmatter]),
    { errors: [] },
  );
});

test("rejects malformed, missing or unsupported types on previously registered entities", () => {
  for (const contents of [
    frontmatter.replace("AdministrativeArea", "[AdministrativeArea"),
    frontmatter.replace("AdministrativeArea", "[AdministrativeArea]"),
    frontmatter.replace("AdministrativeArea", "AdministrativeAreas"),
    frontmatter.replace("type: AdministrativeArea\n", ""),
    frontmatter.slice(0, -4),
    "",
  ]) {
    const result = validateContentSchema(file, contents, () => [frontmatter]);
    assert.equal(result.type, "AdministrativeArea");
    assert.match(
      result.errors[0],
      /Cannot resolve the type of this previously registered entity/,
    );
  }
});

test("uses the type even when other frontmatter contains heading-like text", () => {
  const contents = frontmatter.replace(
    "title: Приклад",
    "title: Приклад\ndescription: |\n  ## Приклад\n  ### Підрозділ",
  );
  assert.deepEqual(validateContentSchema(file, contents).errors, []);
});
