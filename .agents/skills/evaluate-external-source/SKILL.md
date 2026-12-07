---
name: evaluate-external-source
description: "Determine editorial admissibility, historical-document exceptions, and mandatory follow-up for article links."
---

# Evaluate an external source

Read the [editorial admissibility and article-link policy](references/credibility-policy.md). Apply it to the exact item, passage, and use. For historical support, apply [claim-level source criticism](../research-facts/references/evidence-and-application.md#assess-claims) to the admissible evidence.

## Identify the item and its use

- Start with supplied and already-recorded evidence, including inspected passages. Before any new lookup, retrieval, or inspection, apply the [research authorization rules](../../../AGENTS.md#research-authorization) and, where applicable, the [Nysh and archival rules](../research-facts/references/nysh-archival.md).
- Identify the linked item and its publication, actual hostname and known redirects, language, and publication date as needed to apply the policy. Match hostnames or subdomains at dot boundaries. Distinguish publication from the original document date, period described, upload, and access dates. One established exclusion is sufficient. Missing information matters when it could change the decision, such as an unknown publication date for Russian-language material on an otherwise eligible domain.
- Determine what the reader uses the link for. Apply the policy to each use if they overlap.

| Use | What to assess |
| --- | --- |
| Evidentiary citation | The exact claim and supporting passage. This includes claims in captions, tables, and notes. |
| Bibliographic reference | The identity of the work or edition. Use bibliographic details for identification. If readers are also asked to rely on its contents, assess that use as evidence. |
| Navigation or access | The intended destination and function, such as finding a document or reaching an entity's page. Apply the policy's Wikipedia rule where relevant. |
| Resource discussed as the subject | Identify the item accurately, such as by its exact title. Assess any link to the item under the same policy and assess claims about it separately, including claims about its authorship, contents, or influence. |

## Establish any document exception

When an excluded resource supplies a potentially qualifying document, identify the original, its creator when known, its original date, and the exact page, folio, entry, or other locator. If the date is approximate, the whole possible range must meet the age threshold for the age condition to be established. If the range falls entirely short, the exception fails. A range that straddles the threshold leaves it unresolved.

- Establish fidelity for the passage from the reproduction and available provenance, using permitted reading methods. Prefer an archival or other credible copy when available. A host's unsupported authenticity claim or machine-only OCR/HTR cannot establish the exception. A modern translation is a lead to the underlying document. Apply the exception to a qualifying original-language reproduction. Reuse user-confirmed readings within their stated scope and preserve their uncertainties. For a translation prepared for an article, establish the exception on the underlying text and identify the translation through [citations-and-notes](../citations-and-notes/SKILL.md).
- A faithful partial reproduction can qualify for the identifiable passage it preserves. Establish enough context to identify and date the original, locate the excerpt, and tell where it begins and ends. Gaps in context that prevent this or prevent judging fidelity leave the exception unresolved. Record other missing context as a limit on the claims the excerpt can support.
- Distinguish the original from introductions, captions, notes, summaries, and other editorial additions. Evaluate an intact passage separately if these additions are clearly distinguishable. Known changes to the text of the passage, such as silent modernization or rewriting, defeat fidelity for that reproduction. A scan's file format alone establishes neither age nor fidelity.

## Decide and use the result

| Outcome | Action |
| --- | --- |
| Admissible for the stated use | Use it for that function. Assess historical claims separately. |
| Document exception established | Cite the qualifying document at the established locator. Keep host commentary and other passages outside that decision. |
| Confirmed exclusion for this use | The applicable rule is established and the exception is inapplicable or ruled out. Use excluded material only as a lead. |
| Eligibility unresolved | A fact needed to apply the policy remains unknown. Keep the item as a lead pending verification. |
| Document exception unresolved | The exclusion is established and a potentially qualifying document still lacks necessary proof of identity, age, locator, or fidelity. Keep the item as a lead pending verification. |

Record the link or item, passage, relevant basis, and material limits in the existing task or evidence notes when needed to explain or reuse the decision. Record the basis and scope of an established exception where it can be checked again. For reusable source-specific facts, use the existing records through [manage-sources](../manage-sources/SKILL.md). Routine decisions need no separate assessment note. Keep process details outside `content/`.

## Hand off encountered article links

For links requiring mandatory scheduling under the policy, use [create-research-task](../create-research-task/SKILL.md), which routes existing matches through the [article-link task lifecycle](../research-facts/references/task-lifecycle.md#mandatory-article-link-follow-ups). Scheduling does not authorize research, source retrieval, or article edits.

Supply the exact URL, encountered article paths and local locators, the affected function or claim, the exclusion or precise uncertainty, and plausible leads from the evidence already in hand. Group occurrences when one answer resolves them. Define one question and a verifiable outcome:

- When resolving eligibility or a plausible exception could settle the use, make the question about the missing fact and require a recorded admissibility decision. If the item still needs replacement after verification, assess what remains under the same scheduling rule.
- For confirmed exclusion, or when verification is unlikely to resolve the use, make the question about admissible evidence for the claim or an admissible alternative for the link's function. Allow a documented editorial resolution based on the evidence, such as qualifying a fact or retiring a link whose function is already covered.

Keep the existing citation traceable until an authorized, supported disposition is applied. Report the decision and material limits, the task path or existing match, and any still-pending action. Use the [regression scenarios](references/regression-scenarios.md) when changing these instructions.
