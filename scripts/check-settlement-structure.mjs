import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import remarkFrontmatter from "remark-frontmatter";
import remarkParse from "remark-parse";
import { unified } from "unified";

const directory = process.argv[2] ?? "content/settlement";
const order = [
  "Історія",
  "Адміністративна належність",
  "Реєстратори",
  "Переписи та ревізії",
  "Дотичні фонди",
  "Дотичні справи",
  "Див. також",
  "Спільноти місцевих",
];
const required = ["Історія", "Реєстратори"];
const placeholder = "Розділ у роботі.";
const shortcut =
  "> [!info] Народження, шлюби та смерті\n" +
  "> [[#Реєстратори|Де шукати метричні книги й актові записи]]";
const period =
  /\b\d{1,4}(?![\d])(?=\s*р(?:ок|ік|\.)|$|[–—:])|\b[12]\d{3}\b|\b[IVXLCDM]+\b.*(?:століт|сторіч|тисячоліт|ст\.)|^Датування не встановлено|^Доба бронзи/;
const parser = unified().use(remarkParse).use(remarkFrontmatter, ["yaml"]);

function headingText(node) {
  return node.children.map((child) => child.value ?? "").join("");
}

function sectionText(content, headings, index) {
  return content
    .slice(
      headings[index].position.end.offset,
      headings[index + 1]?.position.start.offset,
    )
    .replace(/^\[\^[^\]\n]+\]:[^\n]*(?:\n[ \t]+[^\n]*)*/gm, "")
    .trim();
}

const files = (await readdir(directory))
  .filter((file) => file.endsWith(".md") && file !== "index.md")
  .sort();
const errors = [];

for (const file of files) {
  const filename = path.join(directory, file);
  const content = await readFile(filename, "utf8");
  const nodes = parser.parse(content).children;
  const headings = nodes.filter(
    (node) => node.type === "heading" && node.depth === 2,
  );
  const names = headings.map(headingText);
  const report = (message) => errors.push(`${filename}: ${message}`);

  if (
    names.join("\n") !==
    order.filter((heading) => names.includes(heading)).join("\n")
  ) {
    report(
      "Use each allowed level-two heading at most once and in the documented order.",
    );
  }

  for (const name of required) {
    const index = names.indexOf(name);
    if (index < 0) {
      report(`Missing required section «${name}».`);
      continue;
    }
    const body = sectionText(content, headings, index);
    if (!body) report(`Add content or «${placeholder}» under «${name}».`);
    if (name === "Історія" && body && body !== placeholder) {
      const end = headings[index + 1]?.position.start.offset ?? content.length;
      const history = nodes.filter(
        (node) =>
          node.position.start.offset > headings[index].position.end.offset &&
          node.position.start.offset < end,
      );
      const subsections = history.filter(
        (node) => node.type === "heading" && node.depth === 3,
      );
      if (history[0] !== subsections[0] || subsections.length === 0) {
        report("Start populated history with a level-three period heading.");
      }
      for (const subsection of subsections) {
        const title = headingText(subsection);
        if (!period.test(title))
          report(`Missing period in history heading «${title}».`);
      }
    }
    if (name === "Реєстратори") {
      const beforeSections = content.slice(
        0,
        headings[0].position.start.offset,
      );
      const position = beforeSections.indexOf(shortcut);
      const illustration = beforeSections.search(/^(?:> \[!figure\]|!\[)/m);
      const linked =
        position >= 0 && (illustration < 0 || position < illustration);
      if (body && body !== placeholder && !linked) {
        report(
          "Put the records shortcut before the first illustration and level-two heading.",
        );
      }
      if (body === placeholder && content.includes(shortcut)) {
        report(
          "Use the records shortcut when the registrar section has information.",
        );
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated settlement structure in ${files.length} articles.`);
}
