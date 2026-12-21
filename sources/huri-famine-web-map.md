---
schema_version: 1
id: SRC-huri-famine-web-map
title: "Famine Web Map"
type: reference
creator: "Harvard Ukrainian Research Institute, MAPA Digital Atlas of Ukraine"
language: "англійська, українська"
url: "https://www.gis.huri.harvard.edu/famine-web-map"
access: open
last_checked: "2026-12-21"
inspected:
  - locator: "Oral History of Ukrainian Village Culture of the 1920-30s, Testimonies/MapServer/0, OBJECTID 105–110, 115, 118–120, 122–123"
    basis: source_text
    note: "Прочитано атрибути карток Калитинки, Покутиного й Джурина в межах 126 рядків шару. Аудіо не прослухано. Повна назва файла і адреса в полях filename і concat."
  - locator: "Testimonies, master_Holod_Interviews/MapServer/0, OBJECTID 719 і 751"
    basis: source_text
    note: "Бібліографічні посилання й географічні поля Плебанівки та Зведенівки. Зміст друкованих свідчень за цими локаторами не звірено."
  - locator: "Rural Direct Famine Losses, 1933, per 1000; raions, master_losses/MapServer/5, OBJECTID 133, Ray-1933-04-59"
    basis: source_text
    note: "Рядок Шаргородського району Вінницької області на адміністративній основі квітня 1933 року. Прочитано поля з розрахунками втрат, часткою колективізованих господарств і хлібозаготівлями."
---

# Famine Web Map

Вебкарта проєкту *The Great Famine Project* з демографічними розрахунками, радянською статистикою та покажчиками усної історії. Корисна для пошуку розповідей про сільську культуру Калитинки, Покутиного й Джурина, друкованих свідчень про Плебанівку й Зведенівку та порівняння показників районів тодішньої Вінницької області. Рівні атрибуції відрізняються залежно від шару. Районні дані описують відповідну історичну територію. Картки аудіо і виданих свідчень локалізують джерела, а подробиці самих подій потребують звірки з їхнім змістом.

## Пошук і цитування

[Опис проєкту](https://www.gis.huri.harvard.edu/great-famine-project), [інтерактивний застосунок](https://harvard-cga.maps.arcgis.com/apps/webappviewer/index.html?id=f7592aad617f486390d086f91bb24be3) і [конфігурація вебкарти](https://harvard-cga.maps.arcgis.com/sharing/rest/content/items/bdee2d8bbd1f4899a3a21ab013244c8c/data?f=json). Маршрут до атласу зафіксовано у [Fontes № 91](https://sources-ukraine.huri.share.library.harvard.edu/items/show/91).

- [Усна історія сільської культури, шар 0](https://maps-huri-ws.net/arcgis/rest/services/famine_maps/Testimonies/MapServer/0). Обліковий номер картки `OBJECTID` відрізняється від номера `id` у назві аудіофайлу. Оригінальні файли адресовано на сервер Університету Саскачевану. Під час перевірки старої сторінки проєкту DRC повідомив про відсутність сторінки та міграцію матеріалів. Зразок файла № 107 поза картою не відкрився. Опис незалежного ресурсу містить [Fontes № 33](https://sources-ukraine.huri.share.library.harvard.edu/items/show/33).
- [Покажчик друкованих свідчень, шар 0](https://maps-huri-ws.net/arcgis/rest/services/famine_maps/master_Holod_Interviews/MapServer/0). Друковані сторінки в полі `Document`. Посилання на аудіо проєкту Нолла містяться в іншому шарі.
- [Рядок 133 районного шару втрат](https://maps-huri-ws.net/arcgis/rest/services/famine_maps/master_losses/MapServer/5/133). У спільній таблиці є поля з суфіксом `1933_1934`. Вебкарта явно датує оцінки прямих втрат 1933 роком у підписах підшарів 4, 5, 7 і 8. [Методична довідка](https://www.gis.huri.harvard.edu/demographic-research) описує демографічну реконструкцію, надлишкову смертність і дефіцит народжень.

## Пов’язані дослідження

[Огляд Fontes для Шаргородщини](../tasks/research-sharhorod-area-site-huri-sources.md#докази-й-відповідь) містить поіменні й посторінкові локатори. [Дослідження Historic Podillya](../tasks/research-sharhorod-area-medieval-toponyms.md) охоплює іншу програму MAPA.
