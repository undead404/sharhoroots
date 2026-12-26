---
schema_version: 1
id: SRC-polona-szarogrod-index
title: "Polona — покажчик збігів за Szarogród"
creator: "Biblioteka Narodowa, Warszawa"
type: catalog
language: "польська та інші мови"
url: "https://polona.pl/"
access: open
last_checked: "2026-12-26"
artifacts:
  - path: sources/texts/polona-szarogrod-index/context.txt
    kind: index
    locator: "Szarogród, 613 збігів поза check, press-check, passage і local-lead"
    provenance: "Ранги та ключі з pages.txt, номери рядків за машинним текстом сторінок Polona. Тематичні підказки за лексикою сторінки й вибірковим читанням уривків."
    status: unverified
  - path: sources/texts/polona-szarogrod-index/check-and-press.txt
    kind: index
    locator: "Szarogród, 383 позиції check і 25 press-check, 396 різних сторінок видачі за ключем objectId та contentId"
    provenance: "Локатори з pages.txt і рішення за машинними фрагментами Polona. Ранг збігається з покажчиком, назви видань див. у pages.txt."
    status: unverified
  - path: sources/texts/polona-szarogrod-index/pages.txt
    kind: index
    locator: "Szarogród, рядки 1–1648, сторінки 0–16 повнотекстового пошуку"
    provenance: "Ідентифікатори й заголовки Polona та робочі позначки відбору за фрагментами. Згадки в тексті потребують перевірки."
    status: unverified
  - path: sources/texts/polona-szarogrod-index/gazeta-rolnicza-1895-12.txt
    kind: ocr
    locator: "Gazeta Rolnicza, 1895, № 12, pages/page14.txt, оголошення U Stefana Derseville"
    provenance: "Уривок без виправлень із https://polona.pl/api/search-service/fulltext/polona/fulltext/content/single/ca42051a-17e7-4678-ad16-6eafeb2335e0/ac7445df-0b1e-49e6-85bb-02d870789a9e"
    engine: "unknown"
    status: unverified
  - path: sources/texts/polona-szarogrod-index/gazeta-rolnicza-1895-13.txt
    kind: ocr
    locator: "Gazeta Rolnicza, 1895, № 13, pages/page13.txt, оголошення U Stefana Derseville"
    provenance: "Уривок без виправлень із https://polona.pl/api/search-service/fulltext/polona/fulltext/content/single/c3020098-7ec1-4bc0-841d-e14337deb256/06135cc1-276c-4ed3-a2a1-9989de915b72"
    engine: "unknown"
    status: unverified
  - path: sources/texts/polona-szarogrod-index/gazeta-rolnicza-1895-14.txt
    kind: ocr
    locator: "Gazeta Rolnicza, 1895, № 14, pages/page10.txt, оголошення U Stefana Derseville"
    provenance: "Уривок без виправлень із https://polona.pl/api/search-service/fulltext/polona/fulltext/content/single/73bb9ab5-45d2-4276-a00b-b2be11843045/ca7e3f7a-032b-47e0-9e75-aa96e16f5952"
    engine: "unknown"
    status: unverified
  - path: sources/texts/polona-szarogrod-index/gazeta-rolnicza-1895-15.txt
    kind: ocr
    locator: "Gazeta Rolnicza, 1895, № 15, pages/page10.txt, оголошення U Stefana Derseville"
    provenance: "Уривок без виправлень із https://polona.pl/api/search-service/fulltext/polona/fulltext/content/single/8da1cfaa-3aa4-4854-a87f-9fd6ae672b45/08c3b87f-ebf6-485b-9fd3-83d46df706b8"
    engine: "unknown"
    status: unverified
  - path: sources/texts/polona-szarogrod-index/gazeta-rolnicza-1895-16.txt
    kind: ocr
    locator: "Gazeta Rolnicza, 1895, № 16, pages/page14.txt, оголошення U Stefana Derseville"
    provenance: "Уривок без виправлень із https://polona.pl/api/search-service/fulltext/polona/fulltext/content/single/dd558d9d-e147-486e-a229-572325356add/a352ee92-512c-4ed2-b692-17bc22c27315"
    engine: "unknown"
    status: unverified
inspected:
  - locator: "Групи short, context, known-title, book-notice і variant без press-check, № 2–1648 у context.txt"
    basis: machine_only
    note: "Усі 613 сторінок оброблено машинно, в дев’яти випадках звірено з текстом ZIP. У вибраних уривках розглянуто контекст згадки. Номери рядків від одиниці в посторінковому TXT."
  - locator: "Групи check і press-check у pages.txt, 396 рядків у check-and-press.txt"
    basis: machine_only
    note: "Перевірено машинні тексти збігів у контексті сторінки. Для частини рядків звірено номери файлів у TXT ZIP. Дві бібліотечні копії номера не рахувати як різні публікації."
  - locator: "Повнотекстова видача Szarogród за 26.12.2026, сторінки 0–16 по 100"
    basis: catalog
    note: "Ідентифікатори, назви й доступність фрагментів. Для 548 позицій текст недоступний у відкритій видачі."
  - locator: "Gazeta Rolnicza, 1895, R. 35, № 12–16, оголошення про продаж кобил у Пасинках"
    basis: machine_only
    note: "Зіставлено уривки Polona з п’яти випусків. Це повтори однієї пропозиції. OCR дає різні числа верст до станції."
---

# Polona — покажчик збігів за Szarogród

## Покриття

[Покажчик](texts/polona-szarogrod-index/pages.txt) дає локатори для досліджень Шаргорода та його поштової округи, шкіл, маєтків і власників на Поділлі. Із нього можна відновити пошук усередині видання й розпізнати ту саму сторінку в інших запитах. Порядок ідентифікаторів відповідає [запиту за польською формою назви](../tasks/research-sharhorod-area-site-polona.md#повнотекстовий-пошук-polona-26122026). Для наступних запитів звіряти пару `objectId` та `contentId`. Позначка `pageNumber` належить індексу. Друковану пагінацію варто перевірити в примірнику. У 16 рядках збігаються шифр об’єкта та номер сторінки з іншими рядками, але різняться ідентифікатори вмісту.

## Як читати покажчик

- `rank` — порядкове місце у видачі від одиниці. Посторінковий текст доступний за адресою `https://polona.pl/api/search-service/fulltext/polona/fulltext/content/single/{objectId}/{contentId}` для відкритих матеріалів.
- `protected` і `closed` — порожній уривок для захищеного видання. `ocr` — є пошуковий фрагмент. `passage` — збережено локальний машинний текст цілої сторінки для розгляду. Межі фактично прочитаного зазначено в дослідницькому журналі.
- `known-title` — відома назва видання, `book-notice` — імовірна реклама чи бібліографічна згадка. Повторення праці перевіряти на рівні видання й сторінки.
- `local-lead` — місцеві терміни про установи, господарство та населені пункти. `context` — історичні імена або регіон. `short` — назва наприкінці уривка. `variant` — відхилення написання. `check` — інший збіг. Розподіл за текстовими ознаками автоматичний, кожна група може містити потрібний уривок.
- `press-check` — звірити із журналом польських газет. Порівнювати дату й випуск, враховувати додатки та повторні відбитки.

## Додаткова перевірка контексту

[Другий покажчик](texts/polona-szarogrod-index/check-and-press.txt) охоплює 383 рядки `check` і 25 рядків `press-check`, із них 12 належать до обох груп. Об’єднання дає 396 різних пар ідентифікаторів. За `rank` можна приєднати заголовок і випуск з основного покажчика. Для всіх отримано первинний машинний текст сторінки Polona та розглянуто контекст збігу. `single+zip` позначає також збіг із текстом у файлі `pages/pageN.txt` архіву. Рік і номер газети звірено за виданням, для повторів зазначено попередню межу локалізації. Назви, числа та імена потребують ручної звірки з друком.

Для інших поселень корисні [Тарнавський про маєток та господарство](tarnawski-dzialalnosc-gospodarcza-zamoyskiego-1935.md), № 1108 про Мовчани, № 38–39 про цукроварню та № 763 про василіянську школу в Шаргороді. Записи з позначкою `check` в основному покажчику збережено у вихідному порядку.

## Пасинки в оголошеннях 1895 року

*Gazeta Rolnicza*, Warszawa, R. 35, 1895, Biblioteka Narodowa, mf.108061. Зіставлено фрагменти про продаж кобил у Стефана Дерсевіля, де наведено пошту Шаргород і станцію Ярошенка. У кожному випадку звірено розташування в окремому TXT ZIP за входженням прізвища. Номер файла лічиться від нуля. Сторінку друкованого часопису не виводимо з номера файла. Текст Polona машинний, рушій невідомий.

| Випуск за каталогом | Рядок покажчика | OCR без виправлень |
| --- | --- | --- |
| [№ 12, 23 marca 1895](https://polona.pl/item-view/ca42051a-17e7-4678-ad16-6eafeb2335e0?page=14) | 1581 | [page14.txt](texts/polona-szarogrod-index/gazeta-rolnicza-1895-12.txt) |
| [№ 13, 30 marca 1895](https://polona.pl/item-view/c3020098-7ec1-4bc0-841d-e14337deb256?page=13) | 1579 | [page13.txt](texts/polona-szarogrod-index/gazeta-rolnicza-1895-13.txt) |
| [№ 14, 6 kwietnia 1895](https://polona.pl/item-view/73bb9ab5-45d2-4276-a00b-b2be11843045?page=10) | 1454 | [page10.txt](texts/polona-szarogrod-index/gazeta-rolnicza-1895-14.txt) |
| [№ 15, 13 kwietnia 1895](https://polona.pl/item-view/8da1cfaa-3aa4-4854-a87f-9fd6ae672b45?page=10) | 1560 | [page10.txt](texts/polona-szarogrod-index/gazeta-rolnicza-1895-15.txt) |
| [№ 16, 20 kwietnia 1895](https://polona.pl/item-view/dd558d9d-e147-486e-a229-572325356add?page=14) | 1590 | [page14.txt](texts/polona-szarogrod-index/gazeta-rolnicza-1895-16.txt) |

## Короткі згадки й відомі видання

[Покажчик контекстів](texts/polona-szarogrod-index/context.txt) охоплює 613 збігів із 440 об’єктів після вилучення вже розглянутої газетної групи.

- У групі `short` лишилося 319 позицій.
- У групі `context` лишилося 155 позицій.
- У групі `known-title` лишилося 108 позицій.
- У групі `book-notice` лишилося 27 позицій.
- У групі `variant` лишилося 4 позиції.

`single` позначає отриманий текст сторінки, `single+zip` також збіг із файлом у ZIP після вилучення крайніх пропусків. `lines` дає номери рядків зі збігами у тексті сторінки. Підказки про лексику охоплюють усю сторінку. Зв’язок назв на сусідніх шпальтах потребує предметної перевірки. Позиції 2 та 17 відповідають одній сторінці різних примірників номера від 30 березня 1905 року.

- № 472, *Głos*, 1888, № 36, page2.txt, рядки 230–232, 285–286, 293–303, 317–325. Огляд домашніх промислів. Число зайнятих обробкою шкіри в OCR пошкоджене.
- № 711, *Dykcjonarz teatrów polskich*, page109.txt, гасло 208, рядки 21–26. Окремі згадки 1765 і 1854 років. Друге повідомлення потребує перевірки місця гри.
- № 1419, *Tygodnik Lekarski*, 1862, № 3, с. 18, page1.txt. Продаж виробів двох осередків обробки шкіри подано спільно.
- № 1459, *Ziarno*, 1904, № 34, page17.txt, рядки 211–218. Дату в некролозі слід звірити з датою відкриття справи ДАЖО-178-1-336.
