---
schema_version: 1
id: SRC-nara-cir-russians-to-america-1834-1897
title: "Russians to America Passenger Data File, 1834 - 1897"
type: catalog
creator: "Balch Institute for Ethnic Studies. Center for Immigration Research"
date: "1834–1897"
language: "англійська"
url: "https://catalog.archives.gov/id/1746337"
shelfmark: "NARA Collection CIR, NAID 566638 and 1746337; NN3-CIR-98-001"
last_checked: "2026-12-23"
inspected:
  - locator: "NAID 566638, scopeAndContentNote; NAID 1746337, digitalObjects"
    basis: catalog
    note: "Звірено охоплення й ідентифікатори файлів даних в офіційному експорті NARA. Рядки пасажирів та маніфести не переглянуто."
  - locator: "NAID 1746337, об’єкт 350902324, 573_1-3DP.pdf, Supplementary User Note 1, с. 1–2, п. 5, і с. 3, рубрика Destination Code Table and Village Code Tables"
    basis: machine_only
    note: "Прочитано вбудований повний машинний текст у каталожному експорті. Поля LRES і DEST та їхню різну функцію підтверджує англомовний опис серії."
---

# Покажчик пасажирських списків «Russians to America», 1834–1897

## Чинний стан і межі опрацювання

[Серія NARA, NAID 566638](https://catalog.archives.gov/id/566638) описує 527 394 транскрибовані пасажирські записи про прибуття до Балтимора, Бостона, Нового Орлеана, Нью-Йорка й Філадельфії. У наборі переважають прибуття до Нью-Йорка. Поле `LRES` вказує останнє зазначене місце проживання і придатне для пошуку емігрантів із Шаргорода, Мурафи, Джурина та інших поселень Поділля, якщо джерело наводить населений пункт. Укладачі могли уніфікувати написання. У документації `U` означає невідоме місце, а поле `DEST` фіксує пункт призначення. Індекс складено за відібраними маніфестами. Місцеві рядки й походження окремих пасажирів за цим набором ще не звірено.

## Корисні локатори

| Об’єкт NAID 1746337 | Ідентифікатор NARA | Призначення |
| --- | --- | --- |
| `CIR0603.RUS.Y3497.zip` | `350902321` | Пасажирські записи з `LRES` і номером маніфесту |
| `CIR0603.HDRSDAT.csv` | `350902322` | Заголовки маніфестів для зіставлення за номером, із судном, датою прибуття й кодом порту |
| `CIR0603.RVILCOD.csv` | `350902327` | Допоміжний список варіантів назв, незалежний пошук за рядками потрібен у `LRES` |
| `573_1-3DP.pdf` | `350902324` | Технічна документація, зокрема NARA `Supplementary User Note 1`, с. 1–2, п. 5 |

## Пошук і цитування

Картки серії та файла доступні в [офіційному експорті каталогу NARA](https://www.archives.gov/developer/national-archives-catalog-dataset), об’єкти `descriptions/collections/coll_CIR/coll_CIR-5.jsonl` і `descriptions/collections/coll_CIR/coll_CIR-1.jsonl` відповідно. [Довідка NARA про генеалогічні електронні записи](https://www.archives.gov/research/genealogy/electronic-records) дає посилання на завантаження файла. Реквізити маніфесту й саму графу останнього проживання можна звіряти після зіставлення пасажирського й заголовкового файлів. Записи 1912 і 1923 років у колекціях [M1359](nara-galveston-passenger-lists-m1359.md) та [T715](nara-new-york-t715-rigoff-1923.md) поза датами цього файла. Точне перекриття з [покажчиком, представленим як Castle Garden](nara-passenger-arrival-index-1820-1912.md), залежить від ідентифікації маніфесту.

[Запис дослідження](../tasks/research-sharhorod-area-site-nara.md#заблокований-доступ--запит-до-людини) фіксує перевірку доступу та запит для відновлення пошуку.
