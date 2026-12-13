---
schema_version: 1
id: SRC-bn-boz-1602-zamoyski-copybook
title: "[Kopiariusz korespondencji Tomasza Zamoyskiego]"
type: primary
date: "XVII століття за каталогом, опрацьований лист від 18 травня 1626 року"
language: "польська та латинська"
url: "https://polona.pl/preview/75fd2a6b-3ea0-433a-b48b-ab073a0061f4"
shelfmark: "Biblioteka Narodowa, Rps BOZ 1602, мікрофільм mf. 29507"
local_copy: "books/bn-boz-1602-339"
access: open
last_checked: "2026-12-13"
artifacts:
  - path: sources/texts/bn-boz-1602/folio-339r-skryba-pp-v3.txt
    kind: htr
    locator: "Арк. 339r, Polona, кадр 619, рядки 1–27 за виводом HTR"
    provenance: "Сирий локальний вивід Nysh 0.53.1, один голос, латинка, зі скану IIIF Polona у максимальній роздільності. Збережено без виправлень."
    engine: "Nysh 0.53.1, Скриба PPv3, skryba_pp_v3.safetensors"
    status: unverified
inspected:
  - locator: "BN Data 5208706 (MMS 991047971559705066), Polona UUID 75fd2a6b-3ea0-433a-b48b-ab073a0061f4 і маніфест IIIF"
    basis: catalog
    note: "Звірено шифр, мови, фоліацію, мікрофільм і послідовність міток 772 кадрів. Поле MARC 950 веде до примірника Polona. Текстового шару немає."
  - locator: "Арк. 338v–340r, Polona, кадри 618–621, локальні файли 338v.jpg, 339r.jpg, 339v.jpg, 340r.jpg"
    basis: machine_only
    note: "Локальне HTR дало текст усіх чотирьох кадрів. Початок, кінець і дата цільового листа виділяються на 339r, на сусідніх кадрах інші листи. Читання рядків 5–17 і 21–27 потребує людської звірки, зокрема топонімів, формул переказу і доручення щодо Дзіка."
---

# Копіарій листування Томаша Замойського, BOZ 1602

## Чинний стан і межі опрацювання

Польсько-латинський рукописний копіарій із Бібліотеки Ординації Замойських у Варшаві. Пошукову цінність мають датовані листи Замойського про оборону подільського пограниччя, Шаргородську волость і передачу звісток. Опрацьовано машинне читання лише чотирьох кадрів довкола листа від 18 травня 1626 року. Авторського примірника не звірено.

## Пошук і цитування

У [записі BN Data](https://data.bn.org.pl/api/bibs.json?title=Kopiariusz%20korespondencji%20Tomasza%20Zamoyskiego) зазначено 379 аркушів з окремо пронумерованими арк. I–II, пропуски фоліації й мікрофільм `mf. 29507`. [Каталог мікрофільмів бібліотеки UMCS](https://bc.umcs.pl/Content/39436/PDF/mikrofilmy_KD_L.pdf#page=163) під назвою копіарія та шифром `BOZ-1602` подає `M-1957` і `M. 764`. [Цифрова копія Polona](https://polona.pl/preview/75fd2a6b-3ea0-433a-b48b-ab073a0061f4) позначена як суспільне надбання. [Маніфест IIIF](https://polona.pl/api/search-service/search/iiif/75fd2a6b-3ea0-433a-b48b-ab073a0061f4/manifest.json) містить підписи аркушів. Номери в переглядачі починаються з 1, параметр `page` починається з 0.

## Корисні локатори

- [Арк. 339r, кадр 619](https://polona.pl/item-view/75fd2a6b-3ea0-433a-b48b-ab073a0061f4?page=618) — лист до польного коронного гетьмана Станіслава Конецпольського, Замостя, 18 травня 1626 року. Рядки 5–17 у [машинному тексті](texts/bn-boz-1602/folio-339r-skryba-pp-v3.txt) містять формули про попередній напад і нові чутки. Рядки 21–27 стосуються передачі важливої кореспонденції та містять дату. [Окремий кадр IIIF](https://polona.pl/iiif/3/33696df5-a2f5-4735-a182-3520841b4ea2/full/max/0/default.jpg).
- [Арк. 338v](https://polona.pl/item-view/75fd2a6b-3ea0-433a-b48b-ab073a0061f4?page=617), [339v](https://polona.pl/item-view/75fd2a6b-3ea0-433a-b48b-ab073a0061f4?page=619), [340r](https://polona.pl/item-view/75fd2a6b-3ea0-433a-b48b-ab073a0061f4?page=620) — суміжні листи. Повний вивід цього прогону, метадані та геометрія рядків збережені локально в `books/bn-boz-1602-339/htr/`.
- Арк. 332 і 344 — листи від 19 березня та 24 липня 1626 року за [Дептою, с. 14–15, прим. 28 і 34](depta-biala-cerkiew-2017.md). Ці аркуші наведено для пошуку.

## Пов’язані дослідження

- [Околиці Шаргорода в травневому набігу 1626 року](../tasks/research-sharhorod-tatar-raid-may-1626.md).
