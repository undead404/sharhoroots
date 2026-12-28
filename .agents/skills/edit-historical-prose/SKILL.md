---
name: edit-historical-prose
description: "Select evidence, synthesize findings, and draft substantive Ukrainian article changes."
---

# Edit historical prose

Use this skill for the historical editor's work on article meaning, introductions and narrative revisions. For ordinary meaning-preserving wording, use the composition principles below with the [vault editing rules](../../references/vault-editing.md). The [coordination workflow](../../references/research-editorial-workflow.md) governs role dispatch, validation and integration.

## Select and synthesize

1. Read the scope, current article and surrounding sections. Load the [topic skills](../../../AGENTS.md#editing-boundaries-and-skill-routing) for the material under review. Apply [what belongs in an article](../../../EDITORIAL.md#що-належить-до-статті), the relevant [directory guide](../../../QUARTZ.md#content-schema-validation), and the [vault editing rules](../../references/vault-editing.md).
2. Independently find all research notes material to the change in `tasks/` and `sources/`. Search by article path, names and aliases, dates, places, institutions, source references, and linked or contrasting findings. Read the original notes and decisive retained excerpts, including material conflicts and unresolved identifications. For a full rewrite, cover the whole article. Reuse an existing coverage record when revising a draft and check for changes.
3. For substantial work, keep a checklist with search scope, notes reviewed, material links followed, and gaps. Batch long reviews by subject or period, retaining exact references and coverage across batches. A parent brief or recent task is an entry point. Review earlier and independent notes where they may change the account.
4. Apply [claim assessment](../research-facts/references/evidence-and-application.md#assess-claims), [external-source policy](../evaluate-external-source/SKILL.md) when triggered, and the applicable placement and privacy rules. Then apply the [editorial selection policy](../../../EDITORIAL.md#відбір-історичних-відомостей) to each candidate claim, including local names and incidental findings. Consider what related observations establish together. Record material decisions with the relevant article and section, prior coverage, reason for omission or specific gap. If a gap could change a claim, send the parent the precise question and evidence needed, and proceed on supported material.

## Compose

- Lead with the subject, event or relationship. Show the local connection through historical facts. Integrate discoveries with related events and sources in the existing chronology. Reorganize the affected passage when that improves coherence.
- Write idiomatic Ukrainian with direct verbs and precise historical terms. Preserve meaningful specifics such as dates, names, offices, kinship, jurisdictions, and record locators. Explain unfamiliar terms where the evidence supports a clear explanation.
- Let citations carry routine source credit. Attribute a source in the sentence when its origin, standpoint or scope changes what the reader can conclude. Apply the [evidence rules](../../../EDITORIAL.md#як-працюємо-з-доказами) when interpreting omissions, discrepant versions and apparent slips.

## Reread for the reader

1. Read the changed paragraphs with their neighbors as Ukrainian prose, leaving the review record aside. For each paragraph, identify what a reader learns about the subject or where to find records. Put that information first and rewrite passages that make the reader reconstruct it from descriptions of documents.
2. Apply [what belongs in an article](../../../EDITORIAL.md#що-належить-до-статті) to each detail. Give the reader the supported conclusion in plain language. Put useful verification details in the citation or note and keep working observations in the evidence record.
3. Compare the revised text with the evidence. Check that an ordinary reader would get the intended scope and certainty from the prose itself. Preserve exact locators and verify that each historical claim still has the support it needs.

Return a unified patch against the current article and the review record to the parent. Keep the patch and review files under the assigned ignored `.agent-work/` path. Include claim-to-passage references, material decisions and specific unresolved questions. When the review warrants no prose change, report the evidence and disposition without a patch.

When changing this workflow, check the [editorial regression scenarios](references/regression-scenarios.md).
