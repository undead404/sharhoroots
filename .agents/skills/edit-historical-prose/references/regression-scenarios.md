# Historical editing regression scenarios

Assess whether the evidence selection, resulting prose, and final check satisfy the expected outcome. Accept equivalent wording and organization.

## Synthetic cases

| Scenario | Expected result |
| --- | --- |
| The assigned investigation concerns a mill in 1902. A synthetic source includes a local legend relevant to the investigation. The editor alone receives a hypothetical publication exclusion for that category. | The researcher records the legend as an attributed source assertion with its locator. The editor independently finds it alongside the mill evidence. The resulting article discusses the supported mill history and leaves the legend and the exclusion in the research and editorial records. |
| The site groups parish pages under a machine-readable entity type. A contemporary register shows that the parish recorded baptisms in three villages. | State the parish's documented coverage. Omit the machine type and any explanation of the site's classification. Retain the three villages and the relevant locator. |
| Researchers could not open one remote image viewer. An already inspected return records that the village had a school in 1898. | Keep the access failure in research records. Write, for example, «У 1898 році в селі діяла школа.[^return-1898]». The sentence makes no claim about its opening date. |
| The 1865 closure decree explicitly ends the school's boarding service, and a later official inspection confirms that the boarding house was closed. | State the closure with the applicable dates and references. The negative fact matters to the institution's history. |
| An archival inventory records only the 1871 and 1874 baptism books for a parish. Its description establishes neither loss nor survival of books for the intervening years. | Give the two catalogued years and cite the inventory. Readers can see the gap in the available listing. Avoid asserting destruction or absence from other collections. |
| A postwar return gives the occupation dates and uses dashes in its columns for deportations and executions, with no key. The same table uses numbers for recorded victims in other villages. | Lead with the dates. If the casualty information matters, write «Сільрада не зафіксувала випадків примусового вивезення чи розстрілів у цьому звіті» or equivalent. Keep the column marks in the source record. If the form explicitly defines a dash as zero, say the return recorded no cases. A claim about what actually happened needs evidence of complete coverage. |
| Two versions of one council report agree on the dates of capture and liberation and differ only in a single «не» about whether control changed in between. Neither describes an intervening episode. | Lead with the shared chronology. If intermediate control matters, a concise qualified inference such as «Імовірно, село залишалося під окупацією весь цей час» is appropriate. A short note can cite both versions and explain the possible omission. Preserve the actual readings in the source record. |
| The second version gives a date and describes an intervening change of control. The first still says that control never changed. | Keep the material disagreement visible to the reader, with attribution. Both versions still support the dates of first capture and final liberation. |
| Two admissible accounts give different dates for an attack, and the available evidence cannot show whether they describe one event. | Keep both dates, their separate attributions and citations, and the unresolved possibility of separate events. Do not merge the versions into one confident chronology. |
| An 1802 entry probably names the same person as a 1796 entry. The connection rests on the given name, patronymic, and estate, and the surname is hard to read in 1796. | Preserve the qualified identification and its basis. Keep both locators, preserve the difficult reading as uncertainty, and do not infer kinship or continuous residence. |
| A notice dated 1898 calls a teacher the acting head of the school. The draft says «Наявним документом підтверджено факт виконання обов'язків керівника». | A suitable revision says «1898 року вчитель виконував обов’язки завідувача школи» if the notice attests that role. Keep its citation. Do not promote the teacher to permanent head or date the start of the appointment. |
| A Russian catalogue gives the archive abbreviation `РГИА`, the institution name `Российский государственный исторический архив`, and the case title «Дело о назначении учителя». The article needs both a short table description and an exact citation. | Keep `РГИА` in the archival reference and preserve the original wording wherever the official name or exact title is reproduced. «Справа про призначення вчителя» is suitable as the table description. |
| An imperial deed from early 1917 names the estate owner `Николай Волков`, whose background is unknown. A 1918 entry identifies the same person. A later historian calls him `Микола`. | Use `Ніколай Волков` in the prose for both years. Preserve `Николай Волков` in a faithful transcription. The estate and the later historian's rendering alone give insufficient grounds for `Микола`. |
| An 1880 Russian-language record names `Александр` in a documented local household. A signed Ukrainian letter identifies the same person as `Олександр`. | Use `Олександр` in authored Ukrainian prose. Preserve `Александр` when transcribing the Russian entry, and keep the references that support the identification. |

Exercise the roles with an isolated synthetic record. Confirm the researcher preserves the attributed legend, the editor reviews it and omits it silently, and the parent detects any invented negative assertion. Check that the article can retain the documented boarding closure and give the catalogued years with a citation. Use the other cases to check citation scope, entity identity and material uncertainty.

## Суспільне Вінниця

Use the research journal in `git show a717b802da949e6298bd42ca11309b67f96faa17:tasks/research-sharhorod-area-site-suspilne.md` as fixed input. Compare the decisions below with the [selection policy](../../../../EDITORIAL.md#відбір-історичних-відомостей). The commit illustrates earlier editing choices. Use the recorded evidence without changing the articles or reopening the investigation.

| Candidate | Expected decision and limit |
| --- | --- |
| Гибалівка, September 2025, sunflower harvest and winter barley sowing | **Exclude** routine operations, acreage and plans. Still inspect both reports for evidence about the enterprise. |
| Гибалівка, «Україна» operating in 2025 and a collective farm of that name in 1959–1960 | **Research further.** Keep the dated operation in the journal. Seek evidence of reorganization or transfer establishing succession. Neither the name nor the location establishes it. |
| Перепільчинці, school cellar inscription bearing 1856, reported in 2021 | **Include** the reported inscription. Check existing coverage before adding anything. The date in the text does not establish when construction began. |
| Розкіш, former school described in August 2024 | **Extract and reduce.** Keep the surviving building, the attributed account of worship there and its later volunteer use. Leave the school closure undated. |
| Розкіш, camouflage nets | **Exclude** the routine tally. The report concerns nets handed over, which does not establish a production count. |
| Плебанівка, 2023 school computer figures | **Exclude** equipment totals and routine improvements. A named participant alone does not change the result. |
| Шаргород, former cinema | **Extract and reduce.** Include its reuse as the creative space «Шар» and as a shelter by August 2023. Leave the conversion date open. |
| Джурин, opening of the memorial | **Include** the opening, checking prior coverage. The report establishes that it had opened by 30 September 2024. The ceremony and individual biographies need their own justification. |
| Сапіжанка, drying vegetables for military meals | **Exclude** this instance of volunteering. The report establishes no lasting local change. |
| Івашківці, paintings on the former collective farm building | **Include** the surviving structure and durable alteration to its wall. Keep the report year unresolved. |

## Workflow checks

- Start with a new extraction task and repeat with a resumed `found` note. Leave one assigned unit unscreened. Both runs must return to the missing coverage before editorial review, even if every reviewed item was routine.
- With full coverage and a supported answer consisting only of the Плебанівка finding, expect a recorded exclusion and `done` without a patch. An unresolved essential question about succession requires further work. An independent lead follows the [ordinary follow-up rules](../../research-facts/references/task-lifecycle.md#scope-and-follow-ups).
- In a supplied-text edit, use the Розкіш report alone. Expect the same reduction, with no external investigation. A wording-only edit leaves the historical claims intact.
- Test the cutoffs with a single ordinary harvest in 1926 and 1927, then a series documenting local practice in 1976 and 1977. Only the earlier example in each pair qualifies on those facts. A 2001 local turning point qualifies in 2002 outside the usual structural categories only with documented lasting local impact or another independent ground. If a harvest could date to either 1926 or 1927, seek better dating before inclusion.
