---
name: local-ocr
description: "Extract local OCR from scanned PDFs/images or make printed scans searchable."
---

# Local OCR workflow

Check [research authorization](../../../AGENTS.md#research-authorization) before running recognition, including on local or attached scans.

Keep source material on this machine for local OCR/HTR. Do not upload documents to a remote OCR service. Load [llm-vision](../llm-vision/SKILL.md) for vision routing and the user-transcription handoff when OCR/HTR reaches its limit.

## Choose the right path

1. For a born-digital PDF, try `pdftotext -layout input.pdf -` first. Use the existing text layer when it is usable.
2. For a printed scan, check `tesseract --list-langs` and select the relevant languages. Use `ukr+rus+pol` for Ukrainian, Russian, and Polish.

   For an image, write the recognized text to stdout:

   ```sh
   tesseract scan.png stdout -l ukr+rus+pol
   ```

   For text from a scanned PDF, save a sidecar without creating a new PDF:

   ```sh
   mkdir -p .agent-work
   ocrmypdf -l ukr+rus+pol --deskew --sidecar .agent-work/ocr.txt --output-type none input.pdf -
   ```

   Use `--pages 7-9` to limit recognition to the relevant PDF pages. The sidecar uses form feeds between pages and marks skipped ranges.

3. For cursive or other handwriting, use Nysh HTR under [llm-vision](../llm-vision/SKILL.md) and the user-installed `read-case` skill.
4. To make a scanned PDF searchable, use OCRmyPDF and write to a separate output path:

   ```sh
   ocrmypdf -l ukr+rus+pol --deskew input.pdf output-searchable.pdf
   ```

## Accuracy and evidence

- OCR/HTR output is a reading aid, not user-confirmed source text; label machine readings and preserve uncertainty rather than silently repairing names, dates, numbers, or claims. Follow `llm-vision` for user-supplied or user-confirmed readings.
- Preserve the 1-based PDF page numbers, which may differ from the numbers printed on the pages.
- Check reading order in columns, tables, and marginalia. Follow `llm-vision` when the layout or reading order remains unresolved.
- General OCR is not specialist handwriting recognition. For cursive archival records, use local HTR suited to that script and period when available; do not present generic OCR or a fluent model guess as a faithful transcription.
- Follow the user-reading handoff in `llm-vision`. If authorized tooling is unavailable, report the exact executable or local path that could not run.
- Do not run OCR over an entire archive when a few representative pages can establish whether the engine/language works.

## Local helper tools

- Use the agent's built-in file tools for searches when possible. For shell searches, use `rg` or fall back to `grep`.
- For optional image preparation or contact sheets, use ImageMagick's `magick` command (for example, `magick montage ...`). Do not assume standalone `montage` or legacy `convert` executables exist. For basic macOS image inspection, conversion, or resizing, `sips` is also available.
- If an optional helper is missing, check it with `command -v` and use the fallback above. If the helper is needed, install the declared Homebrew dependencies using the Reprovisioning command; do not repeatedly retry an unavailable command.

## Local setup checks

```sh
pdftotext -v
tesseract --list-langs
ocrmypdf --version
```

## Reprovisioning

On macOS with Homebrew, install the recorded OCR and helper tools:

```sh
brew bundle install --no-upgrade --file .agents/skills/local-ocr/Brewfile
```

The Brewfile records direct formulae; Homebrew resolves their transitive dependencies. `--no-upgrade` avoids upgrading unrelated already-installed formulae. Homebrew installs its current formula versions.
