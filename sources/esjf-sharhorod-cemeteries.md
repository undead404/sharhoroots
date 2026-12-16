---
schema_version: 1
id: SRC-esjf-sharhorod-cemeteries
title: "ESJF Surveys: Sharhorod Oldest, Old and New Jewish Cemeteries"
creator: "ESJF European Jewish Cemeteries Initiative"
type: catalog
language: "англійська"
url: "https://www.esjf-cemeteries.org/surveys-map/"
access: open
last_checked: "2026-12-16"
inspected:
  - locator: "Sharhorod Old Jewish Cemetery: Cemetery Information; початок і кінець Historical overview"
    basis: source_text
    note: "Прочитано вебтекст картки: координати, 3000 надгробків, крайні знайдені дати, суперечливі датування XVI ст. й 1799 року. Історичного документа на дату заснування не наведено."
  - locator: "Sharhorod Oldest Jewish Cemetery: Cemetery Information; початок і кінець Historical overview"
    basis: source_text
    note: "Прочитано вебтекст: координати центрального кладовища, 20 надгробків, що стоять, знайдені дати 1762–1820; історичне датування через IAJGS. Написи на фотографіях не читалися."
  - locator: "Sharhorod New Jewish Cemetery: Cemetery Information; початок і кінець Historical overview"
    basis: source_text
    note: "Прочитано вебтекст: координати, 895 надгробків, крайні дати 1956 і 2020, переказ дати заснування 1958, охоронець Igor. Дата публікації та дата обстеження в тексті не вказані."
  - locator: "Усі три картки: District, Drone surveys, посилання 3D model після Historical overview"
    basis: source_text
    note: "У грудні 2026 року повторно прочитано поля й установлено три локатори моделей. Самі моделі не оглянуто."
---

# Каталог ESJF: єврейські кладовища Шаргорода

## Чинний стан і межі опрацювання

Три окремі картки одного каталогу допомагають зіставляти назви й місце ділянок; придатні для наступних досліджень кладовищ, надгробків і збереження спадщини. Прочитані текстові описи, не епітафії. Координати й кількість каменів — дані обстеження, не кадастрові межі. Загальний історичний нарис повторюється в усіх трьох картках і не є трьома незалежними джерелами.

## Корисні локатори

- [Sharhorod Oldest Jewish Cemetery](https://www.esjf-cemeteries.org/survey/sharhorod-oldest-jewish-cemetery/): 48.73861, 28.08527, периметр 282 м. Дати знайдених надгробків 1762–1820. Близько двадцяти каменів стоять; інші лежать. У полі збережених споруд зазначений огель. Історичний початок 1590–1648 наведено через IAJGS; нижче автори кажуть про першу половину XVII ст.
- [Sharhorod Old Jewish Cemetery](https://www.esjf-cemeteries.org/survey/sharhorod-old-jewish-cemetery/): 48.74361, 28.0893, периметр 533 м. Після опису підходу до нового кладовища вказано, що старе розташоване за ним. Близько 3000 надгробків; найдавніший знайдений — середина XIX ст., найпізніший — 1945. Поле стану згадує останні поховання в 1950-х. Початок історичного огляду переказує датування серединою XVI ст. від Commission on the Preservation of Jewish Heritage, кінець — стверджує 1799 рік без документального посилання. Розходження не усунуто.
- [Sharhorod New Jewish Cemetery](https://www.esjf-cemeteries.org/survey/sharhorod-new-jewish-cemetery/): 48.74257, 28.08816, периметр 325 м. 895 каменів, знайдені дати 1956–2020. Історичний огляд переказує 1958 рік через IAJGS (на сторінці написано IAGJS), але через камінь 1956 року припускає раніше використання. Самостійного акта заснування немає. У General site condition названий охоронець Igor, який доглядає ділянку; прізвища немає.

## Залежні описи

У Центрі єврейського мистецтва [картка № 43393](https://cja.huji.ac.il/browser.php?id=43393&mode=set) та її [добір фотографій № 46858](https://cja.huji.ac.il/browser.php?id=46858&mode=set) повторюють відомості ESJF про старе кладовище; основна картка додатково відсилає до путівника Лукіна, Соколової й Хаймовича (2000), с. 418, 450, без прив’язки цього посилання саме до 1799 року. [№ 46878](https://cja.huji.ac.il/browser.php?id=46878&mode=set) і [№ 46856](https://cja.huji.ac.il/browser.php?id=46856&mode=set) — найдавніше кладовище. Прочитано текстові поля цих карток. Це повторне використання тих самих обстежень, а не незалежне підтвердження датування.

## Посилання на моделі

У кожній картці поле `Drone surveys` має значення `Yes`, а після історичного огляду стоїть окреме посилання `3D model`. Ідентифікатор у параметрі `file` відрізняє ділянки. Посилання встановлено за картками, вміст моделей не оглянуто.

- [Найдавніше кладовище](https://3dmodels.esjf-cloud.org/index.html?country=ukraine&file=sharhorod_oldest_jewish_cemetery_%28_cartesian_coordinates_%29).
- [Старе кладовище](https://3dmodels.esjf-cloud.org/index.html?country=ukraine&file=sharhorod_old_jewish_cemetery_%28_cartesian_coordinates_%29).
- [Нове кладовище](https://3dmodels.esjf-cloud.org/index.html?country=ukraine&file=sharhorod_new_jewish_cemetery_%28_cartesian_coordinates_%29).

16.12.2026 усі три адреси повернули HTML переглядача з HTTP 200. Його код передає в Plasio окремий файл хмари точок за шляхом `data/<country>/<file>.laz`. Перевірка заголовків відповідей для цих файлів дала HTTP 200 і різні розміри: 128 004 330 байтів для найдавнішої ділянки, 174 677 730 для старої та 137 807 121 для нової. Сервер позначив усі три як змінені 04.06.2021. Це дата серверних метаданих. Самі хмари точок не завантажували й не переглядали, а відображення в браузері не підтверджено.

## Пов’язане дослідження

[Ідентифікація кладовища, пов’язаного з 1799 роком](../tasks/research-sharhorod-jewish-cemetery-1799.md): зіставлення з українською статтею 2019 року, невстановлена документальна основа дати й розміщення результатів у статтях.

[Пошук на ресурсі ESJF](../tasks/research-sharhorod-area-site-esjf.md): охоплення каталогу, межі доступу до моделей і зіставлення місцевих карток.
