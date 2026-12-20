const familySearch = "https://www.familysearch.org/";
const english = `${familySearch}en/`;

export default {
  config: {
    extends: "../.markdownlint.jsonc",
    "familysearch-uk": true,
  },
  // An impossible match keeps YAML visible and works with VS Code's RE2 engine.
  frontMatter: "a^",
  customRules: [
    {
      names: ["familysearch-uk"],
      description: "Use the Ukrainian locale in FamilySearch URLs",
      tags: ["links"],
      parser: "none",
      function({ lines }, onError) {
        for (const [index, line] of lines.entries()) {
          let match = line.indexOf(english);
          while (match !== -1) {
            onError({
              lineNumber: index + 1,
              range: [match + 1, english.length],
              fixInfo: {
                editColumn: match + familySearch.length + 1,
                deleteCount: 2,
                insertText: "uk",
              },
            });
            match = line.indexOf(english, match + english.length);
          }
        }
      },
    },
  ],
};
