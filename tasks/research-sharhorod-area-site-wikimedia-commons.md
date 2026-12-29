---
title: "Які нові відомості про поселення Шаргородщини дає пошук на ресурсі «Вікісховище»?"
type: ResearchTask
status: done
created: 2026-12-07
article_value: high
targets:
  - content/registrar/Lozova-orthodox-Intercession.md
  - content/registrar/Sharhorod-catholic.md
  - content/settlement/Derebchyn.md
  - content/settlement/Fedorivka.md
  - content/settlement/Lozova.md
  - content/settlement/Murafa.md
  - content/settlement/Nosykivka.md
  - content/settlement/Pasynky.md
  - content/settlement/Rakhny-Lisovi.md
  - content/settlement/Sharhorod.md
  - content/settlement/Sloboda-Sharhorodska.md
---

# Які нові відомості про поселення Шаргородщини дає пошук на ресурсі «Вікісховище»?

## Поточний стан

- **Установлено / докази:** [У журналі](#порядок-позицій) зафіксовано 815 різних файлів. Додано п’ять ілюстрацій та прямі переходи до світлин у 11 статтях.
- **Покриття й вичерпані маршрути:** Опрацьовано № 1–1000 включно за картками Вікісховища. У 844 позиціях файлів і 156 позиціях категорій було 52 повтори. Для ілюстрування окремо переглянуто чотирнадцять фотографій.
- **Відкрито / залежність:** Залишилися № 1001–1741 за розмірами категорій, нові дочірні категорії та окремі запити за назвами поселень. Межі можливих висновків щодо карт і підписів збережено нижче.
- **Наступна дія:** [Продовження від № 1001](research-sharhorod-area-site-wikimedia-commons-1001-onward.md) у черзі. Почати з рядка 339 у категорії костелу святого Флоріана.

## Питання

Систематичний пошук. Ця частина охоплює позиції 1–1000 обходу категорій до вилучення повторів. Початкове питання для всіх ділянок збережено нижче.

Які нові для Sharhoroots матеріали можна знайти на цьому ресурсі, якщо шукати за назвами поселень колишнього Шаргородського району, їхніми історичними варіантами та документованою адміністративною належністю?

## Навіщо це

Додати до статей поселень перевірені відомості або точні посилання на джерела, за якими читач зможе продовжити місцеве чи родинне дослідження.

## Вихідна зачіпка

Можливий матеріал для цього пошуку — фотографії, історичні карти та скани, що документують місцеві об’єкти й поселення. Наявність нових придатних згадок і фактичне охоплення окремих поселень потрібно встановити.

## Пошук і джерела

- [Вікісховище](https://commons.wikimedia.org/). Шукати категорії та описи різними мовами; фіксувати дату, автора, походження і стан прав використання.
- Зіставити запити з уже записаними в `tasks/`, `sources/` і наявних місцевих копіях у `books/`. Використовувати засвідчені форми назв потрібними мовами. Омоніми звіряти за датою, юрисдикцією або координатами.
- Охопити поселення, для яких колекція має релевантний період, предмет і пошук або перегляд за місцем. Записати, які назви, варіанти чи ділянки карти й колекції перевірено, які пропущено та чому. Зовнішній пошук обмежити цим ресурсом; переходити за його посиланням до оригіналу для перевірки знахідки.

## Запис дослідження

Систематичне опрацювання Вікісховища. Спершу звірити перелік поселень району станом на 2020 рік і способи доступу. Перша ділянка охоплює до 1000 результатів до вилучення повторів. Перевірити кожен релевантний опис і походження матеріалу, зіставити з місцевими записами. Межа ділянки — тисячний результат або кінець усіх маршрутів.

Тут фіксувати невдалі спроби доступу й технічні обмеження.

### Вебпошук

29.12.2026. Звірено [таблицю ЦВК станом на 21 березня 2020 року](../content/administrative-division/Sharhorod-raion.md#ради-й-поселення-перед-реформою-2020-року) з файлами поселень. Усі 62 статті наявні. У порядку таблиці від Андріївки до Ярового взято заголовки і 132 позиції `aliases`, зокрема попередні назви Петровське й Чапаєве. Враховано [попереднє опрацювання «Вікі любить пам’ятки»](research-sharhorod-area-site-wikilovesmonuments.md#опрацьовані-документи), запис справи [ДАКО-Р4205-1-58](../sources/dako-r4205-1-58.md) та збережені копії з Commons у `books/`.

Перший маршрут — [категорія колишнього району](https://commons.wikimedia.org/wiki/Category:Sharhorod_Raion). Перевірено HTML кореня й [API](https://commons.wikimedia.org/w/api.php?action=query&format=json&list=categorymembers&cmtitle=Category:Sharhorod_Raion&cmlimit=100). Однакові дві підкатегорії й три файли. Обхід у ширину за чергою появи категорій, кожну розгортати один раз. У `list=categorymembers` використано `cmlimit=500`, типовий порядок `sortkey` за зростанням, до зникнення `continue`. Облік до вилучення повторів, включно з категоріями. Іншомовні назви в цій гілці надходять незалежно від мови. Для унікальних файлів звірено картки через `prop=imageinfo`, `iiprop=extmetadata|timestamp|sha1|user|url`. Вебінструмент не відкрив покажчика поселень, API дав список. Після HTTP 429 витримано паузу за `Retry-After` і відновлено обхід із № 82.

Позиції 7–29 [покажчика поселень](https://commons.wikimedia.org/wiki/Category:Populated_places_in_Sharhorod_Raion) охоплюють 23 назви з 62. Для решти 39 та матеріалів поза категоріями потрібен також пошук файлів за назвами й варіантами, включно з прив’язками до старих і нових районів. До нього переходити після категорій.

#### Черга після тисячної позиції

Станом на 29 грудня 2026 року до № 662 включно розгорнуто повні категорії. У категорії № 221 `Category:Saint Florian church, Sharhorod` отримано 403 рядки одним пакетом. Перевірка цієї ділянки доходить до рядка 338, № 1000 [File:Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. 04.jpg](https://commons.wikimedia.org/?curid=202011756). Залишок потрапив у той самий пакет. Рядок 339 — № 1001 [File:Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. 05.jpg](https://commons.wikimedia.org/?curid=202011761), рядок 403 — № 1065 [File:Шаргородська Кальварія (Хресна дорога); меморіальна таблиця відкриття.jpg](https://commons.wikimedia.org/?curid=202005305).

Далі за першою згадкою кожної категорії у № 1–1000 отримано розміри через `prop=categoryinfo`, поле `size`. Нижче — розраховані межі, включно з підкатегоріями й повторними файлами. Перед продовженням звірити порядок і зміни складу з ідентифікаторами. Після № 1741 обійти ще не розкриті підкатегорії за порядком появи від № 1001, далі перейти до повнотекстового пошуку. Кінцеве число позицій цих маршрутів відкрите.

- 1066–1086 · № 222 · [Gates of Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=73650083) · 21
- 1087–1097 · № 223 · [Fountain in Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=73650156) · 11
- 1098–1269 · № 224 · [Great synagogue in Sharhorod](https://commons.wikimedia.org/?curid=21351957) · 172
- 1270–1274 · № 226 · [Monument to Mykhailo Kotsiubynsky in Sharhorod](https://commons.wikimedia.org/?curid=73651698) · 5
- 1275–1287 · № 227 · [Saint Nicholas monastery in Sharhorod](https://commons.wikimedia.org/?curid=21351973) · 13
- 1288–1357 · № 228 · [Saint Nicholas cathedral, Sharhorod](https://commons.wikimedia.org/?curid=73650687) · 70
- 1358–1373 · № 229 · [Gates with bell tower of Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73650849) · 16
- 1374–1417 · № 230 · [Saint Michael church and cells of Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73650902) · 44
- 1418–1430 · № 231 · [Walls with corner tower in Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73650951) · 13
- 1431–1433 · № 232 · [Monastic offices of Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73651023) · 3
- 1434–1441 · № 235 · [Tower of Sharhorod Fortress](https://commons.wikimedia.org/?curid=73651223) · 8
- 1442–1448 · № 236 · [Walls of Sharhorod Fortress](https://commons.wikimedia.org/?curid=73651085) · 7
- 1449–1467 · № 237 · [World War II memorial in Sharhorod](https://commons.wikimedia.org/?curid=21351931) · 19
- 1468 · № 238 · [Players of FC Fortuna Sharhorod](https://commons.wikimedia.org/?curid=180375053) · 1
- 1469–1472 · № 241 · [Matches of FC Sharhorod](https://commons.wikimedia.org/?curid=185816003) · 4
- 1473 · № 242 · [Matches of FC YaSKO Sharhorod](https://commons.wikimedia.org/?curid=185819617) · 1
- 1474–1497 · № 244 · [Historical images of Sharhorod](https://commons.wikimedia.org/?curid=138696323) · 24
- 1498–1499 · № 246 · [Jewish cemeteries in Sharhorod](https://commons.wikimedia.org/?curid=92654778) · 2
- 1500 · № 247 · [Synagogues in Sharhorod](https://commons.wikimedia.org/?curid=156056879) · 1
- 1501–1505 · № 249 · [2021-06-05 Monolit Koziatyn vs Fakel Lypovets](https://commons.wikimedia.org/?curid=185819982) · 5
- 1506–1513 · № 250 · [2021-09-04 YaSKO Sharhorod vs Nyva-2 Vinnytsia](https://commons.wikimedia.org/?curid=185819413) · 8
- 1514–1519 · № 281 · [Statue of Virgin Mary in Florian church, Sharhorod](https://commons.wikimedia.org/?curid=202073738) · 6
- 1520 · № 287 · [Heroiv Maidanu Street, Sharhorod](https://commons.wikimedia.org/?curid=73651056) · 1
- 1521–1523 · № 288 · [Sviato-Mykolaivska Street, Sharhorod](https://commons.wikimedia.org/?curid=73650484) · 3
- 1524 · № 304 · [Andrzej Pronaszko](https://commons.wikimedia.org/?curid=154416993) · 1
- 1525–1531 · № 305 · [Zbigniew Pronaszko](https://commons.wikimedia.org/?curid=15587599) · 7
- 1532 · № 306 · [Mieczysław Wierzejski](https://commons.wikimedia.org/?curid=101654163) · 1
- 1533–1534 · № 307 · [Witold Kazimierz Wierzejski](https://commons.wikimedia.org/?curid=101653986) · 2
- 1535 · № 309 · [Gardener's house, Derebchyn](https://commons.wikimedia.org/?curid=195448345) · 1
- 1536 · № 361 · [Memorial plaque to Mykhailo Kotsiubynsky in Lopatyntsi](https://commons.wikimedia.org/?curid=73654863) · 1
- 1537–1562 · № 363 · [Bell tower of the church of the Intercession, Lozova](https://commons.wikimedia.org/?curid=124118156) · 26
- 1563–1582 · № 364 · [Interior of the church of the Intercession, Lozova](https://commons.wikimedia.org/?curid=124118067) · 20
- 1583–1587 · № 450 · [Bell tower of Saint Nicholas church, Lozova](https://commons.wikimedia.org/?curid=73654773) · 5
- 1588–1591 · № 459 · [Bell tower of Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=141973312) · 4
- 1592–1597 · № 460 · [Cells of Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=73670385) · 6
- 1598–1611 · № 461 · [Gate and walls of Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=73670902) · 14
- 1612–1662 · № 462 · [Immaculate Conception church, Murafa](https://commons.wikimedia.org/?curid=73670335) · 51
- 1663–1673 · № 463 · [Prior's house in Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=73670547) · 11
- 1674–1678 · № 541 · [Main building of the country estate in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98715001) · 5
- 1679–1682 · № 542 · [Memorial column to the victory over Ottoman Empire, Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98714972) · 4
- 1683–1685 · № 558 · [World War II memorial in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98715038) · 3
- 1686–1688 · № 601 · [Churches in Sharhorod](https://commons.wikimedia.org/?curid=73649997) · 3
- 1689–1741 · № 665 · [Interior of Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=124117593) · 53

### Опрацьовані документи

№ 1–131 охоплюють корінь, Nature of Sharhorod Raion, Populated places in Sharhorod Raion, Natural heritage sites in Sharhorod Raion та 23 категорії поселень. З № 132 починаються окремі об’єкти.

Проаналізовано 815 різних карток файлів у 844 позиціях і 156 входжень категорій. Із 1000 рядків 948 мають унікальні номери сторінок при першій появі, 52 повтори позначено біля відповідної назви. У журналі є записи про 91 категорію, яку почали розгортати. Нумерація охоплює всі рядки до № 1000 включно. Друга відповідь 429 під час розгортання надійшла після № 237. Після паузи обхід продовжено з № 238.

Перевірено назви й категорії всіх позицій, а в `extmetadata` кожного файла — опис, дати, авторство, джерело й коротку позначку прав. Опис у реєстрі подано скорочено. У № 853–1000 предмет повторюється в назві. Для № 4 та № 118 поле авторства порожнє. № 50 та № 118 без окремого датування мають час завантаження в Commons 24 жовтня 2008 й 23 серпня 2020 року відповідно. Картка фіксує заяву дописувача про походження й умови використання. Авторство оригіналів, права на окремі зображені твори, історичні дати й присвяти в описах потребують окремої перевірки за наявності розбіжностей. Поле дати іноді означає час публікації або створення зображеного об’єкта. Фотографії й архівні аркуші за цим журналом не транскрибовано.

У межах № 1–1000 перевірено один маршрут. Окремі запити за українськими назвами й історичними варіантами очікують перевірки. Після черги категорій у повнотекстовому пошуку врахувати, зокрема, назви Шаргород, Шаригрод, Шаргородъ, Szarogród, Sharhorod, Shargorod, שרגורוד, שאַרגאָראָד, прив’язки Шаргородський район, Шаргородский район, Жмеринський район і Тульчинський район. Для польських, російських, їдишевих і єврейських форм використати [раніше засвідчені варіанти](research-sharhorod-area-site-wikilovesmonuments.md#вебпошук) разом з назвами карток у цьому переліку. Уникати розгортання гілок про сторонні населені пункти й творчість окремих уродженців поза зв’язком з місцевістю.

#### Порядок позицій

У межах кожної групи назви наведено послідовно. Числа в посиланнях — постійні ідентифікатори сторінок Commons. Назва після «Кат.» відповідає простору Category. Для файлів після назви подано автора, дату за карткою, походження, позначку прав і опис, якщо він уточнює назву. «Власна» означає позначку Own work. Прочерк означає брак поля.

**1–5 · Category:Sharhorod Raion**

- 1. Кат. [Nature of Sharhorod Raion](https://commons.wikimedia.org/?curid=59502636)
- 2. Кат. [Populated places in Sharhorod Raion](https://commons.wikimedia.org/?curid=30465112)
- 3. [Coat of Arms Sharhorod Rayon.png](https://commons.wikimedia.org/?curid=29504900) · Автор невідомий · 2007-09-22 · uk:Зображення:ShargorodRayon.gif · Public domain · Coat of Arms Sharhorod Rayon Vinnytsia Oblast Ukraine
- 4. [Sharhorodskyi rayon prapor.png](https://commons.wikimedia.org/?curid=28563191) · — · 2013-09-25 21:17:28 · Власна based on description from Vinnytsia Information Portal and files File:Sargorod.gif and uk:Файл:Prapor Vinnytskoyi oblasti.svg · Public domain · Flag of Sharhorod Raion
- 5. [Shargorodskyi-Raion.png](https://commons.wikimedia.org/?curid=1583519) · Olegzima · 2007-01 · Olegzima · Public domain · Shargorodskyi-Raion map

**6 · Category:Nature of Sharhorod Raion**

- 6. Кат. [Natural heritage sites in Sharhorod Raion](https://commons.wikimedia.org/?curid=48855214)

**7–29 · Category:Populated places in Sharhorod Raion**

- 7. Кат. [Sharhorod](https://commons.wikimedia.org/?curid=30465108)
- 8. Кат. [Andriivka, Sharhorod Raion](https://commons.wikimedia.org/?curid=83844867)
- 9. Кат. [Budne, Vinnytsia Oblast](https://commons.wikimedia.org/?curid=73653141)
- 10. Кат. [Derebchyn](https://commons.wikimedia.org/?curid=98712886)
- 11. Кат. [Dzhuryn, Vinnytsia Oblast](https://commons.wikimedia.org/?curid=73653236)
- 12. Кат. [Fedorivka, Sharhorod Raion](https://commons.wikimedia.org/?curid=83844982)
- 13. Кат. [Ivashkivtsi, Vinnytsia Oblast](https://commons.wikimedia.org/?curid=73653392)
- 14. Кат. [Khomenky, Vinnytsia Oblast](https://commons.wikimedia.org/?curid=73671334)
- 15. Кат. [Klekotyna](https://commons.wikimedia.org/?curid=73653527)
- 16. Кат. [Konatkivtsi](https://commons.wikimedia.org/?curid=124118004)
- 17. Кат. [Kopystyryn](https://commons.wikimedia.org/?curid=73653792)
- 18. Кат. [Kozlivka, Sharhorod Raion](https://commons.wikimedia.org/?curid=73653761)
- 19. Кат. [Lopatyntsi, Sharhorod Raion](https://commons.wikimedia.org/?curid=49604807)
- 20. Кат. [Lozova, Sharhorod Raion](https://commons.wikimedia.org/?curid=73654695)
- 21. Кат. [Murafa, Vinnytsia Oblast](https://commons.wikimedia.org/?curid=51131029)
- 22. Кат. [Nosykivka](https://commons.wikimedia.org/?curid=83844914)
- 23. Кат. [Pasynky](https://commons.wikimedia.org/?curid=107298898)
- 24. Кат. [Penkivka, Sharhorod Raion](https://commons.wikimedia.org/?curid=73671141)
- 25. Кат. [Plebanivka, Zhmerynka Raion](https://commons.wikimedia.org/?curid=124118977)
- 26. Кат. [Rakhny-Lisovi](https://commons.wikimedia.org/?curid=73671392)
- 27. Кат. [Sadkivtsi, Sharhorod Raion](https://commons.wikimedia.org/?curid=124113291)
- 28. Кат. [Sloboda-Sharhorodska](https://commons.wikimedia.org/?curid=83844712)
- 29. Кат. [Yukhymivka](https://commons.wikimedia.org/?curid=83844801)

**30–34 · Category:Natural heritage sites in Sharhorod Raion**

- 30. Кат. [Derebchynskyi park (park architecture monument)](https://commons.wikimedia.org/?curid=79392630)
- 31. Кат. [Dzherelo Fedirchyk (natural monument)](https://commons.wikimedia.org/?curid=54865432)
- 32. Кат. [Dzherelo Pivdenne vikno (natural monument)](https://commons.wikimedia.org/?curid=54865434)
- 33. Кат. [Kopystyryn zakaznyk](https://commons.wikimedia.org/?curid=48855183)
- 34. Кат. [Rakhnianskyi park (park architecture monument)](https://commons.wikimedia.org/?curid=79392593)

**35–68 · Category:Sharhorod**

- 35. Кат. [Images from shargorod-miskrada.gov.ua](https://commons.wikimedia.org/?curid=115472647)
- 36. Кат. [2022 Ukrainian Headscarf Day in Sharhorod](https://commons.wikimedia.org/?curid=126447033)
- 37. Кат. [Buildings in Sharhorod](https://commons.wikimedia.org/?curid=93579072)
- 38. Кат. [Coats of arms of Sharhorod](https://commons.wikimedia.org/?curid=13281681)
- 39. Кат. [Cultural heritage monuments in Sharhorod](https://commons.wikimedia.org/?curid=73650017)
- 40. Кат. [FC Fortuna Sharhorod](https://commons.wikimedia.org/?curid=180375202)
- 41. Кат. [FC Sharhorod](https://commons.wikimedia.org/?curid=185816044)
- 42. Кат. [FC YaSKO Sharhorod](https://commons.wikimedia.org/?curid=185819623)
- 43. Кат. [History of Sharhorod](https://commons.wikimedia.org/?curid=160503262)
- 44. Кат. [Judaism in Sharhorod](https://commons.wikimedia.org/?curid=92654807)
- 45. Кат. [Kolos Stadium, Sharhorod](https://commons.wikimedia.org/?curid=112697841)
- 46. Кат. [Monuments and memorials in Sharhorod](https://commons.wikimedia.org/?curid=93578468)
- 47. Кат. [Sharhorod Fortress](https://commons.wikimedia.org/?curid=21352185)
- 48. Кат. [Streets in Sharhorod](https://commons.wikimedia.org/?curid=73650491)
- 49. Кат. [Victory Day in Sharhorod, 2020](https://commons.wikimedia.org/?curid=90038261)
- 50. [Altroom-shar.JPG](https://commons.wikimedia.org/?curid=5061828) · AltRoom · — · Власна · Public domain · Image from Altroom's project in Shargorod
- 51. [Інтер'єр костелу св.Флоріана м.Шаргород.jpg](https://commons.wikimedia.org/?curid=110254623) · NatalkaWiki · 2018-07-29 17:47:11 · Власна · CC BY-SA 4.0 · Інтер'єр костелу св.Флоріана м.ШаргородКомплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 52. [Аромат дощу.jpg](https://commons.wikimedia.org/?curid=106663488) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Перед дощем
- 53. [Вечірнє зарево.jpg](https://commons.wikimedia.org/?curid=106663546) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · вечірнє зарево
- 54. [Водне плесо.jpg](https://commons.wikimedia.org/?curid=106663492) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · водне плесо
- 55. [Дзеркало ночі.jpg](https://commons.wikimedia.org/?curid=106663545) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · захід сонця
- 56. [Дзеркальне плесо.jpg](https://commons.wikimedia.org/?curid=106663487) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Шаргородський став
- 57. [Доброго ранку, рідне село.jpg](https://commons.wikimedia.org/?curid=106663537) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Початок дня
- 58. [Зарево в хмарах.jpg](https://commons.wikimedia.org/?curid=106663539) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · зарево в хмарах
- 59. [Зарево над Мальовничим.jpg](https://commons.wikimedia.org/?curid=106663533) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Захід сонця
- 60. [Зелений оксамит. Ролянські горби.jpg](https://commons.wikimedia.org/?curid=106663490) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Літній пейзаж
- 61. [Золоті крила.jpg](https://commons.wikimedia.org/?curid=106663534) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Після дощу
- 62. [Золота гора. Вечірнє полумя.jpg](https://commons.wikimedia.org/?curid=106663535) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Прекрасне закінчення дня
- 63. [Нічна краса ставу в шаргороді.jpg](https://commons.wikimedia.org/?curid=106663552) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Нічний став
- 64. [Нічне полум’я.jpg](https://commons.wikimedia.org/?curid=106663544) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · край неба палає
- 65. [Поцілунок на ніч.jpg](https://commons.wikimedia.org/?curid=106663542) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · Вечірній пейзаж
- 66. [Сонячна доріжка на водному плесі.jpg](https://commons.wikimedia.org/?curid=106663538) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0
- 67. [Стежки дитинства.jpg](https://commons.wikimedia.org/?curid=106663491) · Shargorod · 2021-06-17 · Власна · CC BY-SA 4.0 · день на "золотій горі"
- 68. [Шаргород. Магазин или контора. 1956г. - panoramio.jpg](https://commons.wikimedia.org/?curid=54492991) · Serg Podshipnick · 13 February 2012 (original upload date) · [Джерело](https://web.archive.org/web/20161021091529/http://www.panoramio.com/photo/66702978) · CC BY 3.0

**69–70 · Category:Andriivka, Sharhorod Raion**

- 69. Кат. [Ancient settlement of Chernyakhov culture, Andriivka](https://commons.wikimedia.org/?curid=124117841)
- 70. Кат. [Monument to Soviet soldiers-countrymen in Andriivka, Sharhorod Raion](https://commons.wikimedia.org/?curid=83844862)

**71–72 · Category:Budne, Vinnytsia Oblast**

- 71. [Dzherelo Fedirchyk (natural monument)](https://commons.wikimedia.org/?curid=54865432) — повтор № 31
- 72. [Dzherelo Pivdenne vikno (natural monument)](https://commons.wikimedia.org/?curid=54865434) — повтор № 32

**73–76 · Category:Derebchyn**

- 73. Кат. [Births in Derebchyn](https://commons.wikimedia.org/?curid=154410490)
- 74. Кат. [Manor in Derebchyn](https://commons.wikimedia.org/?curid=98712870)
- 75. Кат. [Mass grave of 4 Soviet soldiers in Derebchyn](https://commons.wikimedia.org/?curid=98713225)
- 76. Кат. [Monument to Soviet soldiers-countrymen in Derebchyn](https://commons.wikimedia.org/?curid=98713696)

**77–81 · Category:Dzhuryn, Vinnytsia Oblast**

- 77. Кат. [Church of the Nativity of the Theotokos, Dzhuryn](https://commons.wikimedia.org/?curid=123697350)
- 78. Кат. [History of Dzhuryn, Vinnytsia Oblast](https://commons.wikimedia.org/?curid=160500446)
- 79. Кат. [Judaism in Dzhuryn, Vinnytsia Oblast](https://commons.wikimedia.org/?curid=160500005)
- 80. [Djuryn sharg gerb.png](https://commons.wikimedia.org/?curid=82366309) · Генадій Картон · 2019-09-08 · Альбом на ok.ru, посилання в картці · Public domain · Герб села Джурин (Шаргородський район)
- 81. [Джурин.png](https://commons.wikimedia.org/?curid=141468214) · Zygmunt Gerstmann. Cutting from the original map by Yevhen Buket · 1863 · [Джерело](https://jbc.bj.uj.edu.pl/dlibra/doccontent?id=633) · Public domain · Замок на мапі Зигмунда Герстмана

**82 · Category:Fedorivka, Sharhorod Raion**

- 82. Кат. [Park in Fedorivka](https://commons.wikimedia.org/?curid=83844973)

**83 · Category:Ivashkivtsi, Vinnytsia Oblast**

- 83. [Ivashkivci shar gerb.png](https://commons.wikimedia.org/?curid=37179952) · Автор невідомий · 2014-12-07 · [Джерело](http://ivashkivzis.org.ua) · Public domain · Герб с. Івашківці (Шаргородський район)

**84–87 · Category:Khomenky, Vinnytsia Oblast**

- 84. [Burfel Khomenky.jpg](https://commons.wikimedia.org/?curid=85965129) · S-lavrik · 2020-01-16 · Власна · CC BY-SA 4.0 · Водоспад в Хоменках
- 85. [Khomenky village 1930.jpg](https://commons.wikimedia.org/?curid=88649940) · S-lavrik · 2020-03-27 · Власна · CC BY-SA 4.0 · Хоменки і Рекечинці на польській карті 1930 р.
- 86. [Khomenky village in Sharhorodskyi Raion.jpg](https://commons.wikimedia.org/?curid=32014339) · Dimant · 2013-07-10 10:00:27 · Власна · CC BY-SA 3.0
- 87. [Вигляд на православну церкву з вершини правобережного схилу.jpg](https://commons.wikimedia.org/?curid=83127799) · S-lavrik · 2019-10-16 · Власна · CC BY-SA 4.0

**88–91 · Category:Klekotyna**

- 88. Кат. [Burial ground of Cherniakhiv culture in Klekotyna](https://commons.wikimedia.org/?curid=141973425)
- 89. Кат. [Church of the Dormition, Klekotyna](https://commons.wikimedia.org/?curid=21360531)
- 90. Кат. [Football Festival in Klekotyna](https://commons.wikimedia.org/?curid=135981091)
- 91. Кат. [Monument to Soviet soldiers-countrymen in Klekotyna](https://commons.wikimedia.org/?curid=83844518)

**92 · Category:Konatkivtsi**

- 92. Кат. [Exaltation of the Holy Cross church, Konatkivtsi](https://commons.wikimedia.org/?curid=124117924)

**93–94 · Category:Kopystyryn**

- 93. [Kopystyryn zakaznyk](https://commons.wikimedia.org/?curid=48855183) — повтор № 33
- 94. Кат. [Monument to 237 Soviet soldiers-compatriots in Kopystyryn](https://commons.wikimedia.org/?curid=73653787)

**95–96 · Category:Kozlivka, Sharhorod Raion**

- 95. [Kozlivka sharg gerb.png](https://commons.wikimedia.org/?curid=64878912) · Автор невідомий · 2017-12-18 · [Джерело](http://kozlivka.sharrayrada.gov.ua/news/pro-gerb-ta-prapor-kozlivskoi-teritorialnoi-gromadi/) · Public domain · Герб Козлівської територіальної громади Шаргородського району Вінницької області
- 96. [Kozlivka sharg prapor.png](https://commons.wikimedia.org/?curid=64878940) · Автор невідомий · 2017-12-18 · [Джерело](http://kozlivka.sharrayrada.gov.ua/news/pro-gerb-ta-prapor-kozlivskoi-teritorialnoi-gromadi/) · Public domain · Прапор Козлівської територіальної громади Шаргородського району Вінницької області

**97–100 · Category:Lopatyntsi, Sharhorod Raion**

- 97. Кат. [Church of the Intercession, Lopatyntsi](https://commons.wikimedia.org/?curid=73654838)
- 98. Кат. [House of Mykhailo Kotsiubynsky in Lopatyntsi](https://commons.wikimedia.org/?curid=73654875)
- 99. Кат. [Monument to Mykhailo Kotsiubynsky in Lopatyntsi](https://commons.wikimedia.org/?curid=73654908)
- 100. [Lopatyntsi pond.jpg](https://commons.wikimedia.org/?curid=49604539) · Єнотенко · 2016-06-18 13:54:13 · Власна · CC0 · Pond in Lopatyntsi

**101–102 · Category:Lozova, Sharhorod Raion**

- 101. Кат. [Church of the Intercession, Lozova](https://commons.wikimedia.org/?curid=73654656)
- 102. Кат. [Saint Nicholas church, Lozova](https://commons.wikimedia.org/?curid=73654754)

**103–108 · Category:Murafa, Vinnytsia Oblast**

- 103. Кат. [Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=21360513)
- 104. Кат. [Monument to 326 Soviet soldiers-compatriots in Murafa](https://commons.wikimedia.org/?curid=73671065)
- 105. Кат. [Joachim Karol Potocki](https://commons.wikimedia.org/?curid=74010802)
- 106. [Pomnik Ks. Antoniego Chomickiego na cmentarzu w Murafie.jpg](https://commons.wikimedia.org/?curid=20602820) · Piotr Chomicki · 2012-08-10 · Власна · CC BY-SA 3.0
- 107. [Stryjek 2.jpg](https://commons.wikimedia.org/?curid=20602619) · Pchom · 2012-08-10 · Piotr Chhomicki · CC BY-SA 4.0 · Fotografia pomnika Ks. Antoniego Chomickiego
- 108. [Мурафа.png](https://commons.wikimedia.org/?curid=141468231) · Zygmunt Gerstmann. Cutting from the original map by Yevhen Buket · 1863 · [Джерело](https://jbc.bj.uj.edu.pl/dlibra/doccontent?id=633) · Public domain · Замок на мапі Зигмунда Герстмана

**109–111 · Category:Nosykivka**

- 109. Кат. [Ancient settlement of Chernyakhov culture (eastern), Nosykivka](https://commons.wikimedia.org/?curid=124118424)
- 110. Кат. [Ancient settlement of Chernyakhov culture (southern), Nosykivka](https://commons.wikimedia.org/?curid=124118335)
- 111. Кат. [Monument to Soviet soldiers-countrymen in Nosykivka](https://commons.wikimedia.org/?curid=83844909)

**112–122 · Category:Pasynky**

- 112. Кат. [Ancient settlement of Chernyakhov culture (No. 72), Pasynky](https://commons.wikimedia.org/?curid=124118599)
- 113. Кат. [Ancient settlement of Chernyakhov culture (No. 73), Pasynky](https://commons.wikimedia.org/?curid=124118632)
- 114. Кат. [Ancient settlement of Trypillia culture (No. 71), Pasynky](https://commons.wikimedia.org/?curid=124118507)
- 115. Кат. [Monument to Soviet soldiers-countrymen in Pasynky](https://commons.wikimedia.org/?curid=124118834)
- 116. [Вулиця Лесі Українки, 27 села Пасинок, 18 вересня 2020.jpg](https://commons.wikimedia.org/?curid=94212138) · Каріна Ігорівна · 2020-09-18 · Зробила це фото сьогодні, за допомогою телефону. Перша публікація: Фото ще не було опубліковано у жодному місці. · CC BY-SA 4.0 · Це фото.
- 117. [Головна ялинка на території Пасинківського навчально-виховного комплексу, 18 травня 2019.jpg](https://commons.wikimedia.org/?curid=93434903) · Каріна Ігорівна · 2019-05-18 · Зробила це фото 18 травня 2019 року, за допомогою телефону. Перша публікація: Фото ще не було опубліковано у жодному місці. · CC BY-SA 4.0 · Це фото.
- 118. [Зима у селі Пасинки, 26 січня 2018.jpg](https://commons.wikimedia.org/?curid=93433549) · — · — · — · CC BY-SA 4.0
- 119. [Панорама вулиці Лесі Українки в селі Пасинки, 1 січня 2018.jpg](https://commons.wikimedia.org/?curid=93434148) · Каріна Ігорівна · 2018-01-01 · Зробила це фото 1 січня 2018 року, за допомогою телефону. Перша публікація: Фото ще не було опубліковано у жодному місці. · CC BY-SA 4.0 · Це фото.
- 120. [Сільський ставок села Пасинки, 16 січня 2019.jpg](https://commons.wikimedia.org/?curid=93434495) · Каріна Ігорівна · 2019-01-16 · Зробила це фото 16 січня 2019 року, за допомогою телефону. Перша публікація: Фото ще не було опубліковано у жодному місці. · CC BY-SA 4.0 · Це фото.
- 121. [Сільський ставок села Пасинки, 3 травня 2019.jpg](https://commons.wikimedia.org/?curid=93434656) · Каріна Ігорівна · 03. 05. 2019. · Зробила це фото 3 травня 2019 року, за допомогою телефону. Перша публікація: Фото ще не було опубліковано у жодному місці. · CC BY-SA 4.0 · Це фото.
- 122. [Церква села Пасинок, 18 вересня 2020.jpg](https://commons.wikimedia.org/?curid=94211930) · Каріна Ігорівна · 2020-09-18 · Зробила це фото сьогодні, за допомогою телефону. Перша публікація: Фото ще не було опубліковано у жодному місці. · CC BY-SA 4.0 · Це фото.

**123 · Category:Penkivka, Sharhorod Raion**

- 123. Кат. [World War II memorial in Penkivka](https://commons.wikimedia.org/?curid=21360552)

**124 · Category:Plebanivka, Zhmerynka Raion**

- 124. Кат. [Monument to 212 Soviet soldiers-countrymen in Plebanivka](https://commons.wikimedia.org/?curid=124118897)

**125–127 · Category:Rakhny-Lisovi**

- 125. Кат. [Country estate in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=73671388)
- 126. Кат. [Cultural heritage monuments in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98714698)
- 127. [Храм Різдва Пресвятої Богородиці Рахни-Лісові.jpg](https://commons.wikimedia.org/?curid=90971055) · ANDRIYKCH · 2018-06-05 · Власна · CC BY-SA 4.0 · Храм Різдва Богородиці Рахни-Лісові

**128 · Category:Sadkivtsi, Sharhorod Raion**

- 128. [Садківці Шаргородський район.jpg](https://commons.wikimedia.org/?curid=124113390) · Usick · Taken on 2 July 2007 · Власна · Public domain · Садківці, Шаргородський район, Вінницька область

**129–130 · Category:Sloboda-Sharhorodska**

- 129. Кат. [Church of the Nativity of the Theotokos, Sloboda-Sharhorodska](https://commons.wikimedia.org/?curid=83844709)
- 130. Кат. [Turkish column in Sloboda-Sharhorodska](https://commons.wikimedia.org/?curid=83844752)

**131 · Category:Yukhymivka**

- 131. Кат. [Monument to Soviet soldiers-countrymen in Yukhymivka](https://commons.wikimedia.org/?curid=83844793)

**132–143 · Category:Derebchynskyi park (park architecture monument)**

- 132. [Деребчин 1.jpg](https://commons.wikimedia.org/?curid=79359206) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 133. [Деребчин 2.jpg](https://commons.wikimedia.org/?curid=79359208) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 134. [Деребчин 3.jpg](https://commons.wikimedia.org/?curid=79359207) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 135. [Деребчин 4.jpg](https://commons.wikimedia.org/?curid=79359209) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 136. [Деребчин 5.jpg](https://commons.wikimedia.org/?curid=79359210) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 137. [Деребчин 6.jpg](https://commons.wikimedia.org/?curid=79359212) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 138. [Деребчин 7.jpg](https://commons.wikimedia.org/?curid=79359213) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 139. [Деребчин P1760622 Деребчинський парк.jpg](https://commons.wikimedia.org/?curid=110023443) · Posterrr · 2020-08-22 13:07:36 · Власна · CC BY-SA 4.0 · Садиба Потоцького. Парк, Деребчин,
- 140. [Деребчинський парк P1760619.jpg](https://commons.wikimedia.org/?curid=124662619) · Posterrr · 2020-08-22 13:05:10 · Власна · CC BY-SA 4.0 · Садиба Потоцького. Парк, Деребчин,
- 141. [Деребчинський парк P1760620.jpg](https://commons.wikimedia.org/?curid=153909510) · Posterrr · 2020-08-22 13:05:25 · Власна · CC BY-SA 4.0 · Садиба Потоцького. Парк, Деребчин,
- 142. [Деребчинський парк P1760629.jpg](https://commons.wikimedia.org/?curid=151023441) · Posterrr · 2020-08-22 13:12:25 · Власна · CC BY-SA 4.0 · Деребчинський парк, Шаргородський р-н
- 143. [Парк в Деребчині P1760628.jpg](https://commons.wikimedia.org/?curid=93955377) · Posterrr · 2020-08-22 13:11:58 · Власна · CC BY-SA 4.0 · Садиба Потоцького. Парк, Деребчин,

**144 · Category:Dzherelo Fedirchyk (natural monument)**

- 144. [Федірчик.jpg](https://commons.wikimedia.org/?curid=60583775) · Департамент екології та природних ресурсів Вінницької ОДА · 2009-09-22 12:23:21 · Департамент екології та природних ресурсів Вінницької ОДА · CC BY-SA 4.0 · Джерело

**145 · Category:Dzherelo Pivdenne vikno (natural monument)**

- 145. [Південне вікно.jpg](https://commons.wikimedia.org/?curid=60333567) · Департамент екології та природних ресурсів Вінницької ОДА · 2009-09-22 12:40:23 · Департамент екології та природних ресурсів Вінницької ОДА · CC BY-SA 4.0 · Гідрологічна памятка природи місцевого значення

**146–147 · Category:Kopystyryn zakaznyk**

- 146. [Біля річки Мурафа.jpg](https://commons.wikimedia.org/?curid=33099253) · Стас Клевцов · 2014-04-25 05:46:11 · Власна · CC BY-SA 3.0 · «Копистирин», Шаргородський район, с. Копистирин (заплава річки Мурафа, між с. Копистирин та с. Федорівка)
- 147. [Захід сонця над р. Мурафа.jpg](https://commons.wikimedia.org/?curid=33099252) · Стас Клевцов · 2014-04-25 05:42:08 · Власна · CC BY-SA 3.0 · «Копистирин», Шаргородський район, с. Копистирин (заплава річки Мурафа, між с. Копистирин та с. Федорівка)

**148–179 · Category:Rakhnianskyi park (park architecture monument)**

- 148. [P1760554 Рахнянський парк.jpg](https://commons.wikimedia.org/?curid=153909130) · Posterrr · 2020-08-22 11:31:53 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 149. [Деребчинський парк P1760527.jpg](https://commons.wikimedia.org/?curid=151023451) · Posterrr · 2020-08-22 11:24:13 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 150. [Рахни-Лісові P1760589 Льодівня в парку.jpg](https://commons.wikimedia.org/?curid=110023662) · Posterrr · 2020-08-22 12:06:08 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 151. [Рахнянський 1.jpg](https://commons.wikimedia.org/?curid=79359531) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 152. [Рахнянський 10.jpg](https://commons.wikimedia.org/?curid=79359547) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 153. [Рахнянський 11.jpg](https://commons.wikimedia.org/?curid=79359548) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 154. [Рахнянський 12.jpg](https://commons.wikimedia.org/?curid=79359549) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 155. [Рахнянський 13.jpg](https://commons.wikimedia.org/?curid=79359551) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 156. [Рахнянський 14.jpg](https://commons.wikimedia.org/?curid=79359550) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 157. [Рахнянський 15.jpg](https://commons.wikimedia.org/?curid=79359555) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 158. [Рахнянський 2.jpg](https://commons.wikimedia.org/?curid=79359530) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 159. [Рахнянський 3.jpg](https://commons.wikimedia.org/?curid=79359529) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 160. [Рахнянський 4.jpg](https://commons.wikimedia.org/?curid=79359535) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 161. [Рахнянський 5.jpg](https://commons.wikimedia.org/?curid=79359534) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 162. [Рахнянський 6.jpg](https://commons.wikimedia.org/?curid=79359536) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 163. [Рахнянський 7.jpg](https://commons.wikimedia.org/?curid=79359544) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 164. [Рахнянський 8.jpg](https://commons.wikimedia.org/?curid=79359540) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 165. [Рахнянський 9.jpg](https://commons.wikimedia.org/?curid=79359541) · Тетяна Лотоцька · 1899-11-30 · Власна · CC BY-SA 4.0 · Рахнянський парк, Шаргородськицй р-н
- 166. [Рахнянський парк 01.jpg](https://commons.wikimedia.org/?curid=177387424) · Михайло Потупчик · 2008-03-29 18:25:43 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 167. [Рахнянський парк 02.jpg](https://commons.wikimedia.org/?curid=177387426) · Михайло Потупчик · 2008-03-29 18:26:51 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 168. [Рахнянський парк 03.jpg](https://commons.wikimedia.org/?curid=177387425) · Михайло Потупчик · 2008-03-29 18:26:59 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 169. [Рахнянський парк 04.jpg](https://commons.wikimedia.org/?curid=177387429) · Михайло Потупчик · 2008-03-29 18:29:56 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 170. [Рахнянський парк 05.jpg](https://commons.wikimedia.org/?curid=177387430) · Михайло Потупчик · 2008-03-29 18:30:12 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 171. [Рахнянський парк 06.jpg](https://commons.wikimedia.org/?curid=177387431) · Михайло Потупчик · 2008-03-29 18:30:23 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 172. [Рахнянський парк 07.jpg](https://commons.wikimedia.org/?curid=177387432) · Михайло Потупчик · 2008-03-29 18:30:50 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 173. [Рахнянський парк 08.jpg](https://commons.wikimedia.org/?curid=177387433) · Михайло Потупчик · 2008-03-29 18:33:01 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 174. [Рахнянський парк 09.jpg](https://commons.wikimedia.org/?curid=177387434) · Михайло Потупчик · 2008-03-29 18:33:34 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 175. [Рахнянський парк 10.jpg](https://commons.wikimedia.org/?curid=177387437) · Михайло Потупчик · 2008-03-29 18:33:39 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 176. [Рахнянський парк 11.jpg](https://commons.wikimedia.org/?curid=177387436) · Михайло Потупчик · 2008-03-29 18:35:04 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 177. [Рахнянський парк 12.jpg](https://commons.wikimedia.org/?curid=177387438) · Михайло Потупчик · 2008-03-29 18:37:02 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 178. [Рахнянський парк P1760586.jpg](https://commons.wikimedia.org/?curid=124661037) · Posterrr · 2020-08-22 12:01:57 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна
- 179. [Садиба Баланових. Парк P1760526.jpg](https://commons.wikimedia.org/?curid=93955455) · Posterrr · 2020-08-22 11:24:09 · Власна · CC BY-SA 4.0 · Садиба Баланових. Парк, Рахни-Лісові, вул. Гагаріна

**180–203 · Category:Images from shargorod-miskrada.gov.ua**

- 180. [Sharhorod Kolos Stadium 1.jpg](https://commons.wikimedia.org/?curid=112697561) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 181. [Sharhorod Kolos Stadium 10.jpg](https://commons.wikimedia.org/?curid=115452159) · Шаргородська громада · 2021-09-10 · В громаді пройшло урочисте відкриття Гімназіади серед учнів закладів загальної середньої освіти · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 182. [Sharhorod Kolos Stadium 2.jpg](https://commons.wikimedia.org/?curid=112697632) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 183. [Sharhorod Kolos Stadium 3.jpg](https://commons.wikimedia.org/?curid=112697799) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 184. [Sharhorod Kolos Stadium 4.jpg](https://commons.wikimedia.org/?curid=115411564) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 185. [Sharhorod Kolos Stadium 5.jpg](https://commons.wikimedia.org/?curid=115411751) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 186. [Sharhorod Kolos Stadium 6.jpg](https://commons.wikimedia.org/?curid=115411756) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 187. [Sharhorod Kolos Stadium 7.jpg](https://commons.wikimedia.org/?curid=115411760) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 188. [Sharhorod Kolos Stadium 8.jpg](https://commons.wikimedia.org/?curid=115452147) · Шаргородська громада · 2021-09-10 · В громаді пройшло урочисте відкриття Гімназіади серед учнів закладів загальної середньої освіти · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 189. [Sharhorod Kolos Stadium 9.jpg](https://commons.wikimedia.org/?curid=115452152) · Шаргородська громада · 2021-09-10 · В громаді пройшло урочисте відкриття Гімназіади серед учнів закладів загальної середньої освіти · CC BY 4.0 · Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 190. [Sharhorod Kolos Stadium FC Fortuna Veterans.jpg](https://commons.wikimedia.org/?curid=115411782) · Шаргородська громада · 2021-09-26 · Новини спорту · CC BY 4.0 · Veterans of FC Fortuna Sharhorod at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 191. [Sharhorod Kolos Stadium FC Monolit Koziatyn 1.jpg](https://commons.wikimedia.org/?curid=115472554) · Шаргородська громада · 2021-06-07 · Новини спорту · CC BY 4.0 · Winners of Vinnytsia Oblast Cup, FC Monolit Koziatyn, at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 192. [Sharhorod Kolos Stadium FC Monolit Koziatyn 2.jpg](https://commons.wikimedia.org/?curid=115472568) · Шаргородська громада · 2021-06-07 · Новини спорту · CC BY 4.0 · Winners of Vinnytsia Oblast Cup, FC Monolit Koziatyn, at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 193. [Sharhorod Kolos Stadium FC Nyva-2 Vinnytsia.jpg](https://commons.wikimedia.org/?curid=115416567) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Players of FC Nyva-2 Vinnytsia before the game against FC Yasko Sharhorod at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 194. [Sharhorod Kolos Stadium FC Yasko Sharhorod.jpg](https://commons.wikimedia.org/?curid=115416698) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Players of FC Yasko Sharhorod before the game against FC Nyva-2 Vinnytsia at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 195. [Sharhorod Kolos Stadium Monolit-Fakel 1.jpg](https://commons.wikimedia.org/?curid=115472526) · Шаргородська громада · 2021-06-07 · Новини спорту · CC BY 4.0 · Final of Vinnytsia Oblast Cup between FC Monolit Koziatyn and FC Fakel Lypovets at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 196. [Sharhorod Kolos Stadium Monolit-Fakel 2.jpg](https://commons.wikimedia.org/?curid=115472531) · Шаргородська громада · 2021-06-07 · Новини спорту · CC BY 4.0 · Final of Vinnytsia Oblast Cup between FC Monolit Koziatyn and FC Fakel Lypovets at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 197. [Sharhorod Kolos Stadium Monolit-Fakel 3.jpg](https://commons.wikimedia.org/?curid=115472540) · Шаргородська громада · 2021-06-07 · Новини спорту · CC BY 4.0 · Final of Vinnytsia Oblast Cup between FC Monolit Koziatyn and FC Fakel Lypovets at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 198. [Sharhorod Kolos Stadium Yasko Nyva-2 1.jpg](https://commons.wikimedia.org/?curid=115416311) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Game between FC Yasko Sharhorod and FC Nyva-2 Vinnytsia at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 199. [Sharhorod Kolos Stadium Yasko Nyva-2 2.jpg](https://commons.wikimedia.org/?curid=115416302) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Game between FC Yasko Sharhorod and FC Nyva-2 Vinnytsia at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 200. [Sharhorod Kolos Stadium Yasko Nyva-2 3.jpg](https://commons.wikimedia.org/?curid=115416323) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Game between FC Yasko Sharhorod and FC Nyva-2 Vinnytsia at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 201. [Sharhorod Kolos Stadium Yasko Nyva-2 4.jpg](https://commons.wikimedia.org/?curid=115416176) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Game between FC Yasko Sharhorod and FC Nyva-2 Vinnytsia at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 202. [Sharhorod Kolos Stadium Yasko Nyva-2 5.jpg](https://commons.wikimedia.org/?curid=115416315) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Game between FC Yasko Sharhorod and FC Nyva-2 Vinnytsia at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 203. [Sharhorod Kolos Stadium Yasko Nyva-2 6.jpg](https://commons.wikimedia.org/?curid=115416305) · Шаргородська громада · 2021-09-04 · Новини спорту · CC BY 4.0 · Game between FC Yasko Sharhorod and FC Nyva-2 Vinnytsia at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine

**204–212 · Category:2022 Ukrainian Headscarf Day in Sharhorod**

- 204. [2022 Ukrainian Headscarf Day in Sharhorod 1.jpg](https://commons.wikimedia.org/?curid=126447227) · Шаргородська громада · 2022-12-06 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670336784/) · CC BY 4.0 · На Шаргородщині відбувся майстер-клас, присвячений Українській хустці
- 205. [2022 Ukrainian Headscarf Day in Sharhorod 2.jpg](https://commons.wikimedia.org/?curid=126447229) · Шаргородська громада · 2022-12-06 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670336784/) · CC BY 4.0 · На Шаргородщині відбувся майстер-клас, присвячений Українській хустці
- 206. [2022 Ukrainian Headscarf Day in Sharhorod 3.jpg](https://commons.wikimedia.org/?curid=126447228) · Шаргородська громада · 2022-12-06 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670336784/) · CC BY 4.0 · На Шаргородщині відбувся майстер-клас, присвячений Українській хустці
- 207. [2022 Ukrainian Headscarf Day in Sharhorod 4.jpg](https://commons.wikimedia.org/?curid=126447230) · Шаргородська громада · 2022-12-06 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670336784/) · CC BY 4.0 · На Шаргородщині відбувся майстер-клас, присвячений Українській хустці
- 208. [2022 Ukrainian Headscarf Day in Sharhorod 5.jpg](https://commons.wikimedia.org/?curid=126447231) · Шаргородська громада · 2022-12-06 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670336784/) · CC BY 4.0 · На Шаргородщині відбувся майстер-клас, присвячений Українській хустці
- 209. [2022 Ukrainian Headscarf Day in Sharhorod 6.jpg](https://commons.wikimedia.org/?curid=126447232) · Шаргородська громада · 2022-12-06 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670336784/) · CC BY 4.0 · На Шаргородщині відбувся майстер-клас, присвячений Українській хустці
- 210. [2022 Ukrainian Headscarf Day in Sharhorod 7.jpg](https://commons.wikimedia.org/?curid=126447235) · Шаргородська громада · 2022-12-06 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670336784/) · CC BY 4.0 · На Шаргородщині відбувся майстер-клас, присвячений Українській хустці
- 211. [2022 Ukrainian Headscarf Day in Sharhorod 8.jpg](https://commons.wikimedia.org/?curid=126447413) · День української хустки в бібліотеці Шаргорода · 2022-12-07 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670423451/) · CC BY 4.0 · День української хустки: мамина хустка – як пам’ять роду... (Шаргородська міська бібліотека)
- 212. [2022 Ukrainian Headscarf Day in Sharhorod 9.jpg](https://commons.wikimedia.org/?curid=126447414) · День української хустки в бібліотеці Шаргорода · 2022-12-07 · [Джерело](https://shargorod-miskrada.gov.ua/news/1670423451/) · CC BY 4.0 · День української хустки: мамина хустка – як пам’ять роду... (Шаргородська міська бібліотека)

**213–217 · Category:Buildings in Sharhorod**

- 213. Кат. [Religious buildings in Sharhorod](https://commons.wikimedia.org/?curid=93579033)
- 214. Кат. [178 Heroiv Maidanu Street, Sharhorod](https://commons.wikimedia.org/?curid=73651052)
- 215. Кат. [33 Sviato-Mykolaivska Street, Sharhorod](https://commons.wikimedia.org/?curid=73650480)
- 216. Кат. [70 Sviato-Mykolaivska Street, Sharhorod](https://commons.wikimedia.org/?curid=21352027)
- 217. [20150606162245 Шаргород 03.jpg](https://commons.wikimedia.org/?curid=73191484) · Luda.slominska · 2015-06-06 16:25:39 · Власна · CC BY-SA 4.0

**218–219 · Category:Coats of arms of Sharhorod**

- 218. [Polish COA of Sharhorod.gif](https://commons.wikimedia.org/?curid=8972609) · Автор невідомий · 1588-01-26 · uk:Зображення:Sargorod.gif https://www.heraldicum.ru/ukraine/towns/sargorod.htm · Public domain · Coat of arms of Sharhorod under Poland
- 219. [Герб Шаргорода.png](https://commons.wikimedia.org/?curid=29507921) · И.Янушкевич · 1995-05-19 · [Джерело](http://www.heraldry.com.ua/index.php3?lang=U&context=info&id=176#verh) · Public domain · Coat of Arms of Sargorod/Shargorod (Vinnitsa Oblast Ukraine)

**220–237 · Category:Cultural heritage monuments in Sharhorod**

- 220. Кат. [Afghanistan War Memorial in Sharhorod](https://commons.wikimedia.org/?curid=73651559)
- 221. Кат. [Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=51130567)
- 222. Кат. [Gates of Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=73650083)
- 223. Кат. [Fountain in Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=73650156)
- 224. Кат. [Great synagogue in Sharhorod](https://commons.wikimedia.org/?curid=21351957)
- 225. [178 Heroiv Maidanu Street, Sharhorod](https://commons.wikimedia.org/?curid=73651052) — повтор № 214
- 226. Кат. [Monument to Mykhailo Kotsiubynsky in Sharhorod](https://commons.wikimedia.org/?curid=73651698)
- 227. Кат. [Saint Nicholas monastery in Sharhorod](https://commons.wikimedia.org/?curid=21351973)
- 228. Кат. [Saint Nicholas cathedral, Sharhorod](https://commons.wikimedia.org/?curid=73650687)
- 229. Кат. [Gates with bell tower of Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73650849)
- 230. Кат. [Saint Michael church and cells of Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73650902)
- 231. Кат. [Walls with corner tower in Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73650951)
- 232. Кат. [Monastic offices of Saint Nicholas monastery, Sharhorod](https://commons.wikimedia.org/?curid=73651023)
- 233. [33 Sviato-Mykolaivska Street, Sharhorod](https://commons.wikimedia.org/?curid=73650480) — повтор № 215
- 234. [70 Sviato-Mykolaivska Street, Sharhorod](https://commons.wikimedia.org/?curid=21352027) — повтор № 216
- 235. Кат. [Tower of Sharhorod Fortress](https://commons.wikimedia.org/?curid=73651223)
- 236. Кат. [Walls of Sharhorod Fortress](https://commons.wikimedia.org/?curid=73651085)
- 237. Кат. [World War II memorial in Sharhorod](https://commons.wikimedia.org/?curid=21351931)

**238–240 · Category:FC Fortuna Sharhorod**

- 238. Кат. [Players of FC Fortuna Sharhorod](https://commons.wikimedia.org/?curid=180375053)
- 239. [Sharhorod Kolos Stadium 1.jpg](https://commons.wikimedia.org/?curid=112697561) — повтор № 180
- 240. [Sharhorod Kolos Stadium FC Fortuna Veterans.jpg](https://commons.wikimedia.org/?curid=115411782) — повтор № 190

**241 · Category:FC Sharhorod**

- 241. Кат. [Matches of FC Sharhorod](https://commons.wikimedia.org/?curid=185816003)

**242–243 · Category:FC YaSKO Sharhorod**

- 242. Кат. [Matches of FC YaSKO Sharhorod](https://commons.wikimedia.org/?curid=185819617)
- 243. [Sharhorod Kolos Stadium FC Yasko Sharhorod.jpg](https://commons.wikimedia.org/?curid=115416698) — повтор № 194

**244–245 · Category:History of Sharhorod**

- 244. Кат. [Historical images of Sharhorod](https://commons.wikimedia.org/?curid=138696323)
- 245. [ДАХмО Фонд 227, опис 1, том 1, справа 3635. 1838-1839 роки. Метрична книга євреїв різних містечок Подільської губернії. Том 2.pdf](https://commons.wikimedia.org/?curid=72699082) · Подольское губернское правление (1839); ДАХмО (скан/фото, 2018) · 1838-1839 · State Archives of Khmelnytskyi Oblast · Public domain · ДАХмО 227-1-3635. Том 2. 1838-1839 роки. Метричні книги євреїв різних містечок Подільської губернії.

**246–248 · Category:Judaism in Sharhorod**

- 246. Кат. [Jewish cemeteries in Sharhorod](https://commons.wikimedia.org/?curid=92654778)
- 247. Кат. [Synagogues in Sharhorod](https://commons.wikimedia.org/?curid=156056879)
- 248. [ДАХмО Фонд 227, опис 1, том 1, справа 3635. 1838-1839 роки. Метрична книга євреїв різних містечок Подільської губернії. Том 2.pdf](https://commons.wikimedia.org/?curid=72699082) — повтор № 245

**249–278 · Category:Kolos Stadium, Sharhorod**

- 249. Кат. [2021-06-05 Monolit Koziatyn vs Fakel Lypovets](https://commons.wikimedia.org/?curid=185819982)
- 250. Кат. [2021-09-04 YaSKO Sharhorod vs Nyva-2 Vinnytsia](https://commons.wikimedia.org/?curid=185819413)
- 251. [Sharhorod Kolos Stadium 1.jpg](https://commons.wikimedia.org/?curid=112697561) — повтор № 180
- 252. [Sharhorod Kolos Stadium 10.jpg](https://commons.wikimedia.org/?curid=115452159) — повтор № 181
- 253. [Sharhorod Kolos Stadium 2.jpg](https://commons.wikimedia.org/?curid=112697632) — повтор № 182
- 254. [Sharhorod Kolos Stadium 3.jpg](https://commons.wikimedia.org/?curid=112697799) — повтор № 183
- 255. [Sharhorod Kolos Stadium 4.jpg](https://commons.wikimedia.org/?curid=115411564) — повтор № 184
- 256. [Sharhorod Kolos Stadium 5.jpg](https://commons.wikimedia.org/?curid=115411751) — повтор № 185
- 257. [Sharhorod Kolos Stadium 6.jpg](https://commons.wikimedia.org/?curid=115411756) — повтор № 186
- 258. [Sharhorod Kolos Stadium 7.jpg](https://commons.wikimedia.org/?curid=115411760) — повтор № 187
- 259. [Sharhorod Kolos Stadium 8.jpg](https://commons.wikimedia.org/?curid=115452147) — повтор № 188
- 260. [Sharhorod Kolos Stadium 9.jpg](https://commons.wikimedia.org/?curid=115452152) — повтор № 189
- 261. [Sharhorod Kolos Stadium FC Fortuna Veterans.jpg](https://commons.wikimedia.org/?curid=115411782) — повтор № 190
- 262. [Sharhorod Kolos Stadium FC Monolit Koziatyn 1.jpg](https://commons.wikimedia.org/?curid=115472554) — повтор № 191
- 263. [Sharhorod Kolos Stadium FC Monolit Koziatyn 2.jpg](https://commons.wikimedia.org/?curid=115472568) — повтор № 192
- 264. [Sharhorod Kolos Stadium FC Nyva-2 Vinnytsia.jpg](https://commons.wikimedia.org/?curid=115416567) — повтор № 193
- 265. [Sharhorod Kolos Stadium FC Sharhorod 1.jpg](https://commons.wikimedia.org/?curid=114587032) · Вінницька обласна державна адміністрація · 2020-09-29 · На Вінниччині триває інноваційний проєкт щодо вироблення комплексної стратегії розвитку фізичної культури та спорту · CC BY 4.0 · Game of FC Sharhorod at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 266. [Sharhorod Kolos Stadium FC Sharhorod 2.jpg](https://commons.wikimedia.org/?curid=114587042) · Вінницька обласна державна адміністрація · 2020-09-29 · На Вінниччині триває інноваційний проєкт щодо вироблення комплексної стратегії розвитку фізичної культури та спорту · CC BY 4.0 · Game of FC Sharhorod at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 267. [Sharhorod Kolos Stadium FC Sharhorod 3.jpg](https://commons.wikimedia.org/?curid=114587051) · Вінницька обласна державна адміністрація · 2020-09-29 · На Вінниччині триває інноваційний проєкт щодо вироблення комплексної стратегії розвитку фізичної культури та спорту · CC BY 4.0 · Game of FC Sharhorod at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 268. [Sharhorod Kolos Stadium FC Sharhorod 4.jpg](https://commons.wikimedia.org/?curid=114587065) · Вінницька обласна державна адміністрація · 2020-09-29 · На Вінниччині триває інноваційний проєкт щодо вироблення комплексної стратегії розвитку фізичної культури та спорту · CC BY 4.0 · Game of FC Sharhorod at Kolos Stadium in Sharhorod, Zhmerynka Raion, Vinnytsia Oblast, Ukraine
- 269. [Sharhorod Kolos Stadium FC Yasko Sharhorod.jpg](https://commons.wikimedia.org/?curid=115416698) — повтор № 194
- 270. [Sharhorod Kolos Stadium Monolit-Fakel 1.jpg](https://commons.wikimedia.org/?curid=115472526) — повтор № 195
- 271. [Sharhorod Kolos Stadium Monolit-Fakel 2.jpg](https://commons.wikimedia.org/?curid=115472531) — повтор № 196
- 272. [Sharhorod Kolos Stadium Monolit-Fakel 3.jpg](https://commons.wikimedia.org/?curid=115472540) — повтор № 197
- 273. [Sharhorod Kolos Stadium Yasko Nyva-2 1.jpg](https://commons.wikimedia.org/?curid=115416311) — повтор № 198
- 274. [Sharhorod Kolos Stadium Yasko Nyva-2 2.jpg](https://commons.wikimedia.org/?curid=115416302) — повтор № 199
- 275. [Sharhorod Kolos Stadium Yasko Nyva-2 3.jpg](https://commons.wikimedia.org/?curid=115416323) — повтор № 200
- 276. [Sharhorod Kolos Stadium Yasko Nyva-2 4.jpg](https://commons.wikimedia.org/?curid=115416176) — повтор № 201
- 277. [Sharhorod Kolos Stadium Yasko Nyva-2 5.jpg](https://commons.wikimedia.org/?curid=115416315) — повтор № 202
- 278. [Sharhorod Kolos Stadium Yasko Nyva-2 6.jpg](https://commons.wikimedia.org/?curid=115416305) — повтор № 203

**279–282 · Category:Monuments and memorials in Sharhorod**

- 279. [Afghanistan War Memorial in Sharhorod](https://commons.wikimedia.org/?curid=73651559) — повтор № 220
- 280. [Monument to Mykhailo Kotsiubynsky in Sharhorod](https://commons.wikimedia.org/?curid=73651698) — повтор № 226
- 281. Кат. [Statue of Virgin Mary in Florian church, Sharhorod](https://commons.wikimedia.org/?curid=202073738)
- 282. [World War II memorial in Sharhorod](https://commons.wikimedia.org/?curid=21351931) — повтор № 237

**283–286 · Category:Sharhorod Fortress**

- 283. [178 Heroiv Maidanu Street, Sharhorod](https://commons.wikimedia.org/?curid=73651052) — повтор № 214
- 284. [Tower of Sharhorod Fortress](https://commons.wikimedia.org/?curid=73651223) — повтор № 235
- 285. [Walls of Sharhorod Fortress](https://commons.wikimedia.org/?curid=73651085) — повтор № 236
- 286. [Schar1.jpg](https://commons.wikimedia.org/?curid=24176465) · P. Dziedzic (П. Дідич) · before 1860date QS:P,+1860-00-00T00:00:00Z/7,P1326,+1860-00-00T00:00:00Z/9-87 · [Джерело](http://sklep.antykwariat.biz/object/index/id/5645) · Public domain · Szarogród - widok ogólny miasta

**287–288 · Category:Streets in Sharhorod**

- 287. Кат. [Heroiv Maidanu Street, Sharhorod](https://commons.wikimedia.org/?curid=73651056)
- 288. Кат. [Sviato-Mykolaivska Street, Sharhorod](https://commons.wikimedia.org/?curid=73650484)

**289–294 · Category:Victory Day in Sharhorod, 2020**

- 289. [Victory Day in Sharhorod, 2020 - 1.jpg](https://commons.wikimedia.org/?curid=90038400) · Шаргородська РДА · 2020-05-09 10:09:25 · [Джерело](http://sharrda.gov.ua/5686-1939-1945-pamiataiemo-peremahaiemo) · CC BY-SA 4.0 · День Перемоги у Шаргороді
- 290. [Victory Day in Sharhorod, 2020 - 2.jpg](https://commons.wikimedia.org/?curid=90038402) · Шаргородська РДА · 2020-05-09 10:03:13 · [Джерело](http://sharrda.gov.ua/5686-1939-1945-pamiataiemo-peremahaiemo) · CC BY-SA 4.0 · День Перемоги у Шаргороді
- 291. [Victory Day in Sharhorod, 2020 - 3.jpg](https://commons.wikimedia.org/?curid=90038399) · Шаргородська РДА · 2020-05-09 10:07:12 · [Джерело](http://sharrda.gov.ua/5686-1939-1945-pamiataiemo-peremahaiemo) · CC BY-SA 4.0 · День Перемоги у Шаргороді
- 292. [Victory Day in Sharhorod, 2020 - 6.jpg](https://commons.wikimedia.org/?curid=90038407) · Шаргородська РДА · 2020-05-09 · [Джерело](http://sharrda.gov.ua/5686-1939-1945-pamiataiemo-peremahaiemo) · CC BY-SA 4.0 · День Перемоги у Шаргороді
- 293. [Victory Day in Sharhorod, 2020 - 7.png](https://commons.wikimedia.org/?curid=90038406) · Шаргородська РДА · 2020-05-09 · [Джерело](http://sharrda.gov.ua/5686-1939-1945-pamiataiemo-peremahaiemo) · CC BY-SA 4.0 · День Перемоги у Шаргороді
- 294. [Victory Day in Sharhorod, 2020 - 9.jpg](https://commons.wikimedia.org/?curid=90038413) · Шаргородська РДА · 2020-05-09 10:09:58 · [Джерело](http://sharrda.gov.ua/5686-1939-1945-pamiataiemo-peremahaiemo) · CC BY-SA 4.0 · День Перемоги у Шаргороді

**295–300 · Category:Ancient settlement of Chernyakhov culture, Andriivka**

- 295. [Андріївка черняхівське 01.jpg](https://commons.wikimedia.org/?curid=110077196) · Михайло Потупчик · 2018-09-13 14:23:10 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Андріївка, на північ від села
- 296. [Андріївка черняхівське 02.jpg](https://commons.wikimedia.org/?curid=110077198) · Михайло Потупчик · 2018-09-13 14:23:13 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Андріївка, на північ від села
- 297. [Андріївка черняхівське 03.jpg](https://commons.wikimedia.org/?curid=110077197) · Михайло Потупчик · 2018-09-13 14:23:16 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Андріївка, на північ від села
- 298. [Андріївка черняхівське 04.jpg](https://commons.wikimedia.org/?curid=110077199) · Михайло Потупчик · 2018-09-13 14:24:02 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Андріївка, на північ від села
- 299. [Андріївка черняхівське 05.jpg](https://commons.wikimedia.org/?curid=110077201) · Михайло Потупчик · 2018-09-13 14:33:21 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Андріївка, на північ від села
- 300. [Андріївка черняхівське 06.jpg](https://commons.wikimedia.org/?curid=110077203) · Михайло Потупчик · 2018-09-13 14:33:26 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Андріївка, на північ від села

**301–303 · Category:Monument to Soviet soldiers-countrymen in Andriivka, Sharhorod Raion**

- 301. [Андріївка Парк Пам'ять 1.jpg](https://commons.wikimedia.org/?curid=82600226) · PhotoDocumentalist · 2019-09-05 13:54:10 · Власна · CC BY-SA 4.0 · Пам'ятник 76 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Андріївка, вул. Карла Маркса
- 302. [Андріївка Парк Пам'ять 2.jpg](https://commons.wikimedia.org/?curid=82600223) · PhotoDocumentalist · 2019-09-05 13:54:35 · Власна · CC BY-SA 4.0 · Пам'ятник 76 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Андріївка, вул. Карла Маркса
- 303. [Андріївка Парк Пам'ять 3.jpg](https://commons.wikimedia.org/?curid=82600222) · PhotoDocumentalist · 2019-09-05 13:55:36 · Власна · CC BY-SA 4.0 · Пам'ятник 76 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Андріївка, вул. Карла Маркса

**304–307 · Category:Births in Derebchyn**

- 304. Кат. [Andrzej Pronaszko](https://commons.wikimedia.org/?curid=154416993)
- 305. Кат. [Zbigniew Pronaszko](https://commons.wikimedia.org/?curid=15587599)
- 306. Кат. [Mieczysław Wierzejski](https://commons.wikimedia.org/?curid=101654163)
- 307. Кат. [Witold Kazimierz Wierzejski](https://commons.wikimedia.org/?curid=101653986)

**308–312 · Category:Manor in Derebchyn**

- 308. [Derebchynskyi park (park architecture monument)](https://commons.wikimedia.org/?curid=79392630) — повтор № 30
- 309. Кат. [Gardener's house, Derebchyn](https://commons.wikimedia.org/?curid=195448345)
- 310. [Будинок сторожа в садибі Потоцьких P1760618 Деребчин.jpg](https://commons.wikimedia.org/?curid=93955366) · Posterrr · 2020-08-22 13:04:57 · Власна · CC BY-SA 4.0 · Садиба Потоцького, Деребчин,
- 311. [Деребчин P1760611 Конюшні Потоцького.jpg](https://commons.wikimedia.org/?curid=110023425) · Posterrr · 2020-08-22 13:01:28 · Власна · CC BY-SA 4.0 · Садиба Потоцького, Деребчин,
- 312. [Конюшні P1760614.jpg](https://commons.wikimedia.org/?curid=124662627) · Posterrr · 2020-08-22 13:02:41 · Власна · CC BY-SA 4.0 · Садиба Потоцького, Деребчин,

**313–315 · Category:Mass grave of 4 Soviet soldiers in Derebchyn**

- 313. [Братська могила 4 радянських воїнів P1760624 Деребчин.jpg](https://commons.wikimedia.org/?curid=124662616) · Posterrr · 2020-08-22 13:08:59 · Власна · CC BY-SA 4.0 · Братська могила 4 радянських воїнів, загиблих при звільненні села, Деребчин, вул. 50-річчя ВЛКСМ
- 314. [Братська могила 4 радянських воїнів P1760625 Деребчин.jpg](https://commons.wikimedia.org/?curid=110023439) · Posterrr · 2020-08-22 13:09:16 · Власна · CC BY-SA 4.0 · Братська могила 4 радянських воїнів, загиблих при звільненні села, Деребчин, вул. 50-річчя ВЛКСМ
- 315. [Деребчин P1760623 Братська могила 4 радянських воїнів, загиблих при звільненні села.jpg](https://commons.wikimedia.org/?curid=93955386) · Posterrr · 2020-08-22 13:08:57 · Власна · CC BY-SA 4.0 · Братська могила 4 радянських воїнів, загиблих при звільненні села, Деребчин, вул. 50-річчя ВЛКСМ

**316–318 · Category:Monument to Soviet soldiers-countrymen in Derebchyn**

- 316. [Деребчин P 20200822 133630.jpg](https://commons.wikimedia.org/?curid=94278902) · Posterrr · 2020-08-22 13:36:30 · Власна · CC BY-SA 4.0 · Пам'ятник 362 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Деребчин, біля ставка
- 317. [Деребчин Пам'ятник 362 воїнам-односельчанам P 20200822 133651.jpg](https://commons.wikimedia.org/?curid=110023429) · Posterrr · 2020-08-22 13:36:51 · Власна · CC BY-SA 4.0 · Пам'ятник 362 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Деребчин, біля ставка
- 318. [Пам'ятник 362 воїнам-односельчанам (Деребчин) P 20200822 133608.jpg](https://commons.wikimedia.org/?curid=124662633) · Posterrr · 2020-08-22 13:36:08 · Власна · CC BY-SA 4.0 · Пам'ятник 362 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Деребчин, біля ставка

**319–320 · Category:Church of the Nativity of the Theotokos, Dzhuryn**

- 319. [Фото головного входу.jpg](https://commons.wikimedia.org/?curid=110442177) · Secret ua · 2021-09-20 10:34:47 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Джурин,
- 320. [Фото храму ззаду.jpg](https://commons.wikimedia.org/?curid=110442182) · Secret ua · 2021-09-20 10:36:45 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Джурин,

**321–322 · Category:History of Dzhuryn, Vinnytsia Oblast**

- 321. [Dzuryn.jpg](https://commons.wikimedia.org/?curid=50904990) · Nieznani, przed 1928 · 1928 · Antoni Urbański "Podzwonne na zgliszczach Litwy i Rusi", Warszawa 1928 · CC0 · Dżuryn
- 322. [ДАХмО Фонд 227, опис 1, том 1, справа 3635. 1839 рік. Метрична книга євреїв різних містечок Подільської губернії. Том 1.pdf](https://commons.wikimedia.org/?curid=72698754) · Подольское губернское правление (1839); ДАХмО (скан/фото, 2018) · 1839 · State Archives of Khmelnytskyi Oblast · Public domain · ДАХмО 227-1-3635. Том 1. 1839 рік. Метричні книги євреїв різних містечок Подільської губернії.

**323 · Category:Judaism in Dzhuryn, Vinnytsia Oblast**

- 323. [ДАХмО Фонд 227, опис 1, том 1, справа 3635. 1839 рік. Метрична книга євреїв різних містечок Подільської губернії. Том 1.pdf](https://commons.wikimedia.org/?curid=72698754) — повтор № 322

**324–327 · Category:Park in Fedorivka**

- 324. [Федорівський парк 1.jpg](https://commons.wikimedia.org/?curid=82598247) · PhotoDocumentalist · 2019-09-04 14:06:46 · Власна · CC BY-SA 4.0 · Парк, Федорівка, вул. Радгоспна
- 325. [Федорівський парк 2.jpg](https://commons.wikimedia.org/?curid=82598245) · PhotoDocumentalist · 2019-09-04 14:07:27 · Власна · CC BY-SA 4.0 · Парк, Федорівка, вул. Радгоспна
- 326. [Федорівський парк 3.jpg](https://commons.wikimedia.org/?curid=82598249) · PhotoDocumentalist · 2019-09-04 14:03:51 · Власна · CC BY-SA 4.0 · Парк, Федорівка, вул. Радгоспна
- 327. [Федорівський парк 4.jpg](https://commons.wikimedia.org/?curid=82598251) · PhotoDocumentalist · 2019-09-04 14:16:04 · Власна · CC BY-SA 4.0 · Парк, Федорівка, вул. Радгоспна

**328 · Category:Burial ground of Cherniakhiv culture in Klekotyna**

- 328. [Поховання жінки P1220296 Могильник черняхівської культури в Заячівці (тепер частина села Клекотина).jpg](https://commons.wikimedia.org/?curid=139080415) · Posterrr · 2016-05-14 23:20:45 · Власна · CC BY-SA 4.0 · Могильник черняхівської культури, Клекотина, центр села

**329–340 · Category:Church of the Dormition, Klekotyna**

- 329. [Vinnytska Klekotyna Orthodox church-1.jpg](https://commons.wikimedia.org/?curid=21359270) · Investigatio · 2010-09-13 09:51:06 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0192
- 330. [Vinnytska Klekotyna Orthodox church-2.jpg](https://commons.wikimedia.org/?curid=21359271) · Investigatio · 2010-09-13 09:49:55 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0192
- 331. [Vinnytska Klekotyna Orthodox church-3.jpg](https://commons.wikimedia.org/?curid=21359269) · Investigatio · 2010-09-13 09:50:01 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0192
- 332. [Vinnytska Klekotyna Orthodox church-4.jpg](https://commons.wikimedia.org/?curid=21359281) · Investigatio · 2010-09-13 09:58:01 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0192
- 333. [Клекотина P1530425 Церква Успіння Богородиці.jpg](https://commons.wikimedia.org/?curid=94176386) · Posterrr · 2018-09-19 12:51:01 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова
- 334. [Клекотина P1530432 Церква Успіння Богородиці.jpg](https://commons.wikimedia.org/?curid=138732904) · Posterrr · 2018-09-19 12:53:34 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова
- 335. [Клекотина P1530444 Церква Успіння Богородиці.jpg](https://commons.wikimedia.org/?curid=123617792) · Posterrr · 2018-09-19 12:57:18 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова
- 336. [Клекотина, вул. Стрільникова, Церква Успіння Богородиці.jpg](https://commons.wikimedia.org/?curid=73263399) · Prymasal · 2017-09-16 11:06:53 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова
- 337. [Клекотина, Церква Успіння Богородиці P1530450.jpg](https://commons.wikimedia.org/?curid=72982995) · Posterrr · 2018-09-19 13:00:06 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова
- 338. [Клекотина. Церква Успіння Богородиці.jpg](https://commons.wikimedia.org/?curid=81894947) · Posterrr · 2018-09-19 12:57:18 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова
- 339. [Церква Успіння Богородиці (Клекотина) P1530442.jpg](https://commons.wikimedia.org/?curid=72982993) · Posterrr · 2018-09-19 12:57:00 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова
- 340. [ЦЕРКВА Успіння Богородиці.jpg](https://commons.wikimedia.org/?curid=138415806) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Церква Успіння Богородиці, Клекотина, вул. Стрільникова

**341–344 · Category:Football Festival in Klekotyna**

- 341. [Football Festival in Klekotyna 1.jpg](https://commons.wikimedia.org/?curid=135981157) · Мурафська громада · 2023-06-10 · [Джерело](https://murafska-gromada.gov.ua/news/1686560276/) · CC BY 4.0 · 10 червня 2023 року на стадіоні Клекотинського ліцею відбувся фестиваль з футболу, метою якого був збір коштів на баггі для захисників України
- 342. [Football Festival in Klekotyna 2.jpg](https://commons.wikimedia.org/?curid=135981158) · Мурафська громада · 2023-06-10 · [Джерело](https://murafska-gromada.gov.ua/news/1686560276/) · CC BY 4.0 · 10 червня 2023 року на стадіоні Клекотинського ліцею відбувся фестиваль з футболу, метою якого був збір коштів на баггі для захисників України
- 343. [Football Festival in Klekotyna 3.jpg](https://commons.wikimedia.org/?curid=135981159) · Мурафська громада · 2023-06-10 · [Джерело](https://murafska-gromada.gov.ua/news/1686560276/) · CC BY 4.0 · 10 червня 2023 року на стадіоні Клекотинського ліцею відбувся фестиваль з футболу, метою якого був збір коштів на баггі для захисників України
- 344. [Football Festival in Klekotyna 4.jpg](https://commons.wikimedia.org/?curid=135981161) · Мурафська громада · 2023-06-10 · [Джерело](https://murafska-gromada.gov.ua/news/1686560276/) · CC BY 4.0 · 10 червня 2023 року на стадіоні Клекотинського ліцею відбувся фестиваль з футболу, метою якого був збір коштів на баггі для захисників України

**345 · Category:Monument to Soviet soldiers-countrymen in Klekotyna**

- 345. [Клекотина, вул. Вишнева, Пам’ятник 301 воїнам – односельчанам загиблим на фронтах ВВВ.jpg](https://commons.wikimedia.org/?curid=73009086) · Prymasal · 2017-09-16 12:13:24 · Власна · CC BY-SA 4.0 · Пам’ятник 301 воїнам – односельчанам, загиблим на фронтах ВВВ, Клекотина, вул. Вишнева

**346–357 · Category:Exaltation of the Holy Cross church, Konatkivtsi**

- 346. [Воздвиженська церква 1775.jpg](https://commons.wikimedia.org/?curid=106924123) · Secret ua · 2021-05-16 11:19:14 · Власна · CC BY-SA 4.0 · Wooden Church at Konatkivtsi, Vinniytsia Oblast, Ukraine.
- 347. [Конатковецька церква.jpg](https://commons.wikimedia.org/?curid=123907529) · Secret ua · 2021-05-16 11:32:55 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 348. [Низ храму.jpg](https://commons.wikimedia.org/?curid=175995644) · Secret ua · 2021-05-16 11:06:09 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 349. [Погляд з вулиці через паркан.jpg](https://commons.wikimedia.org/?curid=175995639) · Secret ua · 2021-05-16 11:19:56 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 350. [Практичний елемент зі зрубу.jpg](https://commons.wikimedia.org/?curid=175995641) · Secret ua · 2021-05-16 11:07:33 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 351. [Церква з дзвіницею.jpg](https://commons.wikimedia.org/?curid=175995638) · Secret ua · 2021-05-16 11:15:23 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 352. [Церква Святого Здвиження Конатківці 1.jpg](https://commons.wikimedia.org/?curid=200736569) · Oleksandr Malyon · 2025-09-28 08:20:31 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 353. [Церква Святого Здвиження Конатківці 2.jpg](https://commons.wikimedia.org/?curid=200736572) · Oleksandr Malyon · 2025-09-28 08:21:44 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 354. [Церква Святого Здвиження Конатківці 3.jpg](https://commons.wikimedia.org/?curid=200736575) · Oleksandr Malyon · 2025-09-28 08:22:41 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 355. [Церква Святого Здвиження Конатківці 6.jpg](https://commons.wikimedia.org/?curid=200736608) · Oleksandr Malyon · 2025-09-28 08:18:49 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 356. [Церква Святого Здвиження Конатківці.jpg](https://commons.wikimedia.org/?curid=200736571) · Oleksandr Malyon · 2025-09-28 08:18:39 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна
- 357. [Церква у селі Конатківці.jpg](https://commons.wikimedia.org/?curid=123884587) · Secret ua · 2021-05-16 11:06:42 · Власна · CC BY-SA 4.0 · Церква Святого Здвиження, Конатківці, вул. Леніна

**358–359 · Category:Monument to 237 Soviet soldiers-compatriots in Kopystyryn**

- 358. [Vinnytska Kopystyrin WWII Memo.jpg](https://commons.wikimedia.org/?curid=21351798) · Investigatio · 2010-09-13 15:30:47 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0023
- 359. [Копистирин Пам'ятник.jpg](https://commons.wikimedia.org/?curid=82599328) · PhotoDocumentalist · 2019-09-04 15:33:45 · Власна · CC BY-SA 4.0 · Пам'ятник 237 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Копистирин, вул. Островського

**360 · Category:Church of the Intercession, Lopatyntsi**

- 360. [Lopatyntsi church.jpg](https://commons.wikimedia.org/?curid=49604537) · Єнотенко · 2016-06-18 13:48:28 · Власна · CC0 · Intercession of the Theotokos church in Lopatyntsi

**361 · Category:House of Mykhailo Kotsiubynsky in Lopatyntsi**

- 361. Кат. [Memorial plaque to Mykhailo Kotsiubynsky in Lopatyntsi](https://commons.wikimedia.org/?curid=73654863)

**362 · Category:Monument to Mykhailo Kotsiubynsky in Lopatyntsi**

- 362. [Kotsiubynsky monument.jpg](https://commons.wikimedia.org/?curid=49604538) · Єнотенко · 2016-06-18 13:51:28 · Власна · CC0 · Kotsiubynsky monument in Lopatyntsi

**363–449 · Category:Church of the Intercession, Lozova**

- 363. Кат. [Bell tower of the church of the Intercession, Lozova](https://commons.wikimedia.org/?curid=124118156)
- 364. Кат. [Interior of the church of the Intercession, Lozova](https://commons.wikimedia.org/?curid=124118067)
- 365. [Лозова Покровська DSC00125 01.jpg](https://commons.wikimedia.org/?curid=109917989) · Михайло Потупчик · 2017-05-23 15:38:21 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 366. [Лозова Покровська DSC00125 02.jpg](https://commons.wikimedia.org/?curid=109917991) · Михайло Потупчик · 2017-05-23 15:39:12 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 367. [Лозова Покровська DSC00125 03.jpg](https://commons.wikimedia.org/?curid=109917990) · Михайло Потупчик · 2017-05-23 15:39:59 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 368. [Лозова Покровська DSC00125 04.jpg](https://commons.wikimedia.org/?curid=109918000) · Михайло Потупчик · 2017-05-23 15:41:47 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 369. [Лозова Покровська DSC00126 01.jpg](https://commons.wikimedia.org/?curid=109917810) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 370. [Лозова Покровська DSC00126 02.jpg](https://commons.wikimedia.org/?curid=109917812) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 371. [Лозова Покровська DSC00126 03.jpg](https://commons.wikimedia.org/?curid=109917811) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 372. [Лозова Покровська DSC00126 04.jpg](https://commons.wikimedia.org/?curid=109917818) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 373. [Лозова Покровська DSC00126 05.jpg](https://commons.wikimedia.org/?curid=109917819) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 374. [Лозова Покровська DSC00126 06.jpg](https://commons.wikimedia.org/?curid=109917820) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 375. [Лозова Покровська DSC00126 07.jpg](https://commons.wikimedia.org/?curid=109917823) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 376. [Лозова Покровська DSC00126 08.jpg](https://commons.wikimedia.org/?curid=109917822) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 377. [Лозова Покровська DSC00126 09.jpg](https://commons.wikimedia.org/?curid=109917824) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 378. [Лозова Покровська DSC00126 10.jpg](https://commons.wikimedia.org/?curid=109917828) · Михайло Потупчик · 2017-05-23 15:38:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 379. [Лозова Покровська DSC00142 01.jpg](https://commons.wikimedia.org/?curid=109915869) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 380. [Лозова Покровська DSC00142 02.jpg](https://commons.wikimedia.org/?curid=109915866) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 381. [Лозова Покровська DSC00142 03.jpg](https://commons.wikimedia.org/?curid=109915867) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 382. [Лозова Покровська DSC00142 04.jpg](https://commons.wikimedia.org/?curid=109915872) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 383. [Лозова Покровська DSC00142 05.jpg](https://commons.wikimedia.org/?curid=109915871) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 384. [Лозова Покровська DSC00142 06.jpg](https://commons.wikimedia.org/?curid=109915873) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 385. [Лозова Покровська DSC00142 07.jpg](https://commons.wikimedia.org/?curid=109915875) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 386. [Лозова Покровська DSC00142 09.jpg](https://commons.wikimedia.org/?curid=109915877) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 387. [Лозова Покровська DSC00142 10.jpg](https://commons.wikimedia.org/?curid=109915880) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 388. [Лозова Покровська DSC00142 11.jpg](https://commons.wikimedia.org/?curid=109915881) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 389. [Лозова Покровська DSC00142 12.jpg](https://commons.wikimedia.org/?curid=109915879) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 390. [Лозова Покровська DSC00142 13.jpg](https://commons.wikimedia.org/?curid=109915887) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 391. [Лозова Покровська DSC00142 14.jpg](https://commons.wikimedia.org/?curid=109915891) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 392. [Лозова Покровська DSC00142 15.jpg](https://commons.wikimedia.org/?curid=109915890) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 393. [Лозова Покровська DSC00142 16.jpg](https://commons.wikimedia.org/?curid=109915894) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 394. [Лозова Покровська DSC00142 17.jpg](https://commons.wikimedia.org/?curid=109915895) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 395. [Лозова Покровська DSC00142 18.jpg](https://commons.wikimedia.org/?curid=109915897) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 396. [Лозова Покровська DSC00142 19.jpg](https://commons.wikimedia.org/?curid=109915898) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 397. [Лозова Покровська DSC00142 20.jpg](https://commons.wikimedia.org/?curid=109915899) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 398. [Лозова Покровська DSC00142 21.jpg](https://commons.wikimedia.org/?curid=109915902) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 399. [Лозова Покровська DSC00142 22.jpg](https://commons.wikimedia.org/?curid=109915906) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 400. [Лозова Покровська DSC00142 23.jpg](https://commons.wikimedia.org/?curid=109915904) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 401. [Лозова Покровська DSC00142 24.jpg](https://commons.wikimedia.org/?curid=109915908) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 402. [Лозова Покровська DSC00142 25.jpg](https://commons.wikimedia.org/?curid=109915910) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 403. [Лозова Покровська DSC00142 26.jpg](https://commons.wikimedia.org/?curid=109915909) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 404. [Лозова Покровська DSC00142 27.jpg](https://commons.wikimedia.org/?curid=109915913) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 405. [Лозова Покровська DSC00142 28.jpg](https://commons.wikimedia.org/?curid=109915914) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 406. [Лозова Покровська DSC00142 29.jpg](https://commons.wikimedia.org/?curid=109915915) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 407. [Лозова Покровська DSC00142 30.jpg](https://commons.wikimedia.org/?curid=109915916) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 408. [Лозова Покровська DSC00142 31.jpg](https://commons.wikimedia.org/?curid=109915920) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 409. [Лозова Покровська DSC00142 32.jpg](https://commons.wikimedia.org/?curid=109915921) · Михайло Потупчик · 2017-05-23 15:54:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Леніна
- 410. [Лозова, Шаргородський район — церква Покрови.jpg](https://commons.wikimedia.org/?curid=33296632) · Микола Жарких · 1996-07-09 · Фотогалерея пам'яток архітектури України Миколи Жарких, використання даних світлин вільне. · Public domain · Лозова (Шаргородський район Вінницької області). Церква Покрови. Вигляд з південного заходу
- 411. [Покровська церква і дзвіниця, 1700-1702 р. с. Лозова, Шаргородський р-н, Вінницька область..JPG](https://commons.wikimedia.org/?curid=36171810) · Earanta · 2014-10-07 17:06:46 · Власна · CC BY-SA 4.0 · Покровська церква (дер.), Лозова, вул. Леніна
- 412. [Покровська церква, 1700-1702 р. с. Лозова, Шаргородський р-н, Вінницька область..JPG](https://commons.wikimedia.org/?curid=36171809) · Earanta · 2014-10-07 17:08:20 · Власна · CC BY-SA 4.0 · Покровська церква (дер.), Лозова, вул. Леніна
- 413. [Покровська церква, с. Лозова 001.jpg](https://commons.wikimedia.org/?curid=176521802) · Михайло Потупчик · 2016-03-12 13:03:58 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 414. [Покровська церква, с. Лозова 002.jpg](https://commons.wikimedia.org/?curid=176521803) · Михайло Потупчик · 2016-03-12 13:16:39 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 415. [Покровська церква, с. Лозова 003.jpg](https://commons.wikimedia.org/?curid=176521804) · Михайло Потупчик · 2016-03-12 13:16:56 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 416. [Покровська церква, с. Лозова 004.jpg](https://commons.wikimedia.org/?curid=176521807) · Михайло Потупчик · 2016-03-12 13:18:51 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 417. [Покровська церква, с. Лозова 005.jpg](https://commons.wikimedia.org/?curid=176521808) · Михайло Потупчик · 2016-03-12 13:19:02 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 418. [Покровська церква, с. Лозова 006.jpg](https://commons.wikimedia.org/?curid=176521810) · Михайло Потупчик · 2016-03-12 13:19:18 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 419. [Покровська церква, с. Лозова 007.jpg](https://commons.wikimedia.org/?curid=176521813) · Михайло Потупчик · 2016-03-12 13:24:01 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 420. [Покровська церква, с. Лозова 008.jpg](https://commons.wikimedia.org/?curid=176521814) · Михайло Потупчик · 2016-03-12 13:24:28 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 421. [Покровська церква, с. Лозова 009.jpg](https://commons.wikimedia.org/?curid=176521816) · Михайло Потупчик · 2016-03-12 13:26:05 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 422. [Покровська церква, с. Лозова 01.jpg](https://commons.wikimedia.org/?curid=176521367) · Михайло Потупчик · 2016-03-12 12:46:13 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 423. [Покровська церква, с. Лозова 010.jpg](https://commons.wikimedia.org/?curid=176521818) · Михайло Потупчик · 2016-03-12 13:26:32 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 424. [Покровська церква, с. Лозова 011.jpg](https://commons.wikimedia.org/?curid=176521819) · Михайло Потупчик · 2016-03-12 13:28:02 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 425. [Покровська церква, с. Лозова 012.jpg](https://commons.wikimedia.org/?curid=176521820) · Михайло Потупчик · 2016-03-12 13:28:11 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 426. [Покровська церква, с. Лозова 013.jpg](https://commons.wikimedia.org/?curid=176521821) · Михайло Потупчик · 2016-03-12 13:28:19 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 427. [Покровська церква, с. Лозова 014.jpg](https://commons.wikimedia.org/?curid=176521822) · Михайло Потупчик · 2016-03-12 13:28:28 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 428. [Покровська церква, с. Лозова 02.jpg](https://commons.wikimedia.org/?curid=176521369) · Михайло Потупчик · 2016-03-12 12:46:42 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 429. [Покровська церква, с. Лозова 03.jpg](https://commons.wikimedia.org/?curid=176521370) · Михайло Потупчик · 2016-03-12 12:48:41 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 430. [Покровська церква, с. Лозова 04.jpg](https://commons.wikimedia.org/?curid=176521377) · Михайло Потупчик · 2016-03-12 12:49:47 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 431. [Покровська церква, с. Лозова 05.jpg](https://commons.wikimedia.org/?curid=176521379) · Михайло Потупчик · 2016-03-12 12:51:46 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 432. [Покровська церква, с. Лозова 06.jpg](https://commons.wikimedia.org/?curid=176521380) · Михайло Потупчик · 2016-03-12 12:52:03 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 433. [Покровська церква, с. Лозова 07.jpg](https://commons.wikimedia.org/?curid=176521385) · Михайло Потупчик · 2016-03-12 12:54:29 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 434. [Покровська церква, с. Лозова 08.jpg](https://commons.wikimedia.org/?curid=176521387) · Михайло Потупчик · 2016-03-12 12:54:50 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 435. [Покровська церква, с. Лозова 09.jpg](https://commons.wikimedia.org/?curid=176521386) · Михайло Потупчик · 2016-03-12 12:54:50 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 436. [Покровська церква, с. Лозова 10.jpg](https://commons.wikimedia.org/?curid=176521393) · Михайло Потупчик · 2016-03-12 12:55:05 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 437. [Покровська церква, с. Лозова 11.jpg](https://commons.wikimedia.org/?curid=176521394) · Михайло Потупчик · 2016-03-12 12:55:05 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 438. [Покровська церква, с. Лозова 12.jpg](https://commons.wikimedia.org/?curid=176521395) · Михайло Потупчик · 2016-03-12 12:55:14 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 439. [Покровська церква, с. Лозова 13.jpg](https://commons.wikimedia.org/?curid=176521397) · Михайло Потупчик · 2016-03-12 12:55:26 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 440. [Покровська церква, с. Лозова 14.jpg](https://commons.wikimedia.org/?curid=176521398) · Михайло Потупчик · 2016-03-12 12:56:16 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 441. [Покровська церква, с. Лозова 15.jpg](https://commons.wikimedia.org/?curid=176521399) · Михайло Потупчик · 2016-03-12 12:56:24 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 442. [Покровська церква, с. Лозова 16.jpg](https://commons.wikimedia.org/?curid=176521402) · Михайло Потупчик · 2016-03-12 12:56:38 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 443. [Покровська церква, с. Лозова 17.jpg](https://commons.wikimedia.org/?curid=176521404) · Михайло Потупчик · 2016-03-12 12:59:38 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 444. [Покровська церква, с. Лозова 18.jpg](https://commons.wikimedia.org/?curid=176521405) · Михайло Потупчик · 2016-03-12 12:59:47 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 445. [Покровська церква, с. Лозова 19.jpg](https://commons.wikimedia.org/?curid=176521406) · Михайло Потупчик · 2016-03-12 13:00:50 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 446. [Покровська церква, с. Лозова 20.jpg](https://commons.wikimedia.org/?curid=176521409) · Михайло Потупчик · 2016-03-12 13:01:32 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 447. [Покровська церква, с. Лозова 21.jpg](https://commons.wikimedia.org/?curid=176521410) · Михайло Потупчик · 2016-03-12 13:01:39 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 448. [Покровська церква, с. Лозова 22.jpg](https://commons.wikimedia.org/?curid=176521413) · Михайло Потупчик · 2016-03-12 13:01:51 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)
- 449. [Покровська церква, с. Лозова 23.jpg](https://commons.wikimedia.org/?curid=176521416) · Михайло Потупчик · 2016-03-12 13:01:55 · Власна · CC BY-SA 4.0 · Покровська церква, Лозова, вул. Миру (Леніна)

**450–458 · Category:Saint Nicholas church, Lozova**

- 450. Кат. [Bell tower of Saint Nicholas church, Lozova](https://commons.wikimedia.org/?curid=73654773)
- 451. [Інший ракурс храму.jpg](https://commons.wikimedia.org/?curid=153465671) · Secret ua · 2024-06-08 20:04:14 · Власна · CC BY-SA 4.0 · Миколаївська церква, Лозова, вул. Леніна
- 452. [Вечірній храм.jpg](https://commons.wikimedia.org/?curid=153465673) · Secret ua · 2024-06-08 20:02:41 · Власна · CC BY-SA 4.0 · Миколаївська церква, Лозова, вул. Леніна
- 453. [Кучеряві хрести.jpg](https://commons.wikimedia.org/?curid=153465672) · Secret ua · 2024-06-08 20:02:20 · Власна · CC BY-SA 4.0 · Миколаївська церква, Лозова, вул. Леніна
- 454. [Миколаївська церква Лозова 1.jpg](https://commons.wikimedia.org/?curid=200737085) · Oleksandr Malyon · 2025-09-28 10:56:38 · Власна · CC BY-SA 4.0 · Миколаївська церква, Лозова, вул. Миру (Леніна)
- 455. [Миколаївська церква Лозова 2.jpg](https://commons.wikimedia.org/?curid=200737086) · Oleksandr Malyon · 2025-09-28 10:57:30 · Власна · CC BY-SA 4.0 · Миколаївська церква, Лозова, вул. Миру (Леніна)
- 456. [Миколаївська церква Лозова.jpg](https://commons.wikimedia.org/?curid=200737087) · Oleksandr Malyon · 2025-09-28 10:56:26 · Власна · CC BY-SA 4.0 · Миколаївська церква, Лозова, вул. Миру (Леніна)
- 457. [Миколаївська церква. 1752 р. с. Лозова, Шаргородський р-н, Вінницька область..JPG](https://commons.wikimedia.org/?curid=36171726) · Earanta · 2014-10-07 16:58:14 · Власна · CC BY-SA 4.0 · Миколаївська церква (дер.), Лозова, вул. Леніна
- 458. [Миколаївська церква. 1752 р. с. Лозова, Шаргородський р-н,.JPG](https://commons.wikimedia.org/?curid=36171727) · Earanta · 2014-10-07 16:59:11 · Власна · CC BY-SA 4.0 · Миколаївська церква (дер.), Лозова, вул. Леніна

**459–497 · Category:Dominican monastery in Murafa**

- 459. Кат. [Bell tower of Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=141973312)
- 460. Кат. [Cells of Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=73670385)
- 461. Кат. [Gate and walls of Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=73670902)
- 462. Кат. [Immaculate Conception church, Murafa](https://commons.wikimedia.org/?curid=73670335)
- 463. Кат. [Prior's house in Dominican monastery in Murafa](https://commons.wikimedia.org/?curid=73670547)
- 464. [5. Мурафа (Домініканський монастир.jpg](https://commons.wikimedia.org/?curid=62169117) · Neovitaha777 · 2016-07-23 15:06:06 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 465. [5. Мурафа (Комплекс Домініканського монастиря. Огорожа з брамою.jpg](https://commons.wikimedia.org/?curid=62169182) · Neovitaha777 · 2016-07-23 15:03:30 · Власна · CC BY-SA 4.0 · Комплекс Домініканського монастиря. Огорожа з брамою, Мурафа, вул. Дружби
- 466. [Banner DSCN1925 Мурафа.jpg](https://commons.wikimedia.org/?curid=72427938) · V1snyk · 2018-05-01 10:59:54 · Власна · CC BY-SA 4.0 · 05-253-9004
- 467. [DSCN1892 Мурафа.jpg](https://commons.wikimedia.org/?curid=72428015) · V1snyk · 2018-05-01 10:31:52 · Власна · CC BY-SA 4.0 · This is a photo of a monument in Ukraine, number: 05-253-0203
- 468. [DSCN1909 Мурафа.jpg](https://commons.wikimedia.org/?curid=72428014) · V1snyk · 2018-05-01 10:43:24 · Власна · CC BY-SA 4.0 · This is a photo of a monument in Ukraine, number: 05-253-0203
- 469. [DSCN1932 Мурафа.jpg](https://commons.wikimedia.org/?curid=72428018) · V1snyk · 2018-05-01 11:01:33 · Власна · CC BY-SA 4.0 · This is a photo of a monument in Ukraine, number: 05-253-9004
- 470. [Murafa, klasztor P1530356.jpg](https://commons.wikimedia.org/?curid=123617970) · Posterrr · 2018-09-19 12:20:40 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 471. [MurcostKlosy.jpg](https://commons.wikimedia.org/?curid=55169001) · Redactor01 · 2017-01-20 · Власна · CC BY-SA 4.0 · Костел Мурафа
- 472. [Murcostorda.jpg](https://commons.wikimedia.org/?curid=55168838) · Redactor01 · 2017-01-20 · Власна · CC BY-SA 4.0 · Костел Мурафа Наполеон Орда
- 473. [Murcostorg.jpg](https://commons.wikimedia.org/?curid=55443639) · Redactor01 · 2017-01-27 · Власна · CC BY-SA 4.0 · Костел Мурафа орган
- 474. [P1530388 Домініканський монастир.jpg](https://commons.wikimedia.org/?curid=73172791) · Posterrr · 2018-09-19 12:32:51 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 475. [Vinnytska Murafa Catholic monastery Church-1.jpg](https://commons.wikimedia.org/?curid=21359341) · Investigatio · 2010-09-13 09:54:12 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0203
- 476. [Vinnytska Murafa Catholic monastery Church-2.jpg](https://commons.wikimedia.org/?curid=21359350) · Investigatio · 2010-09-13 10:43:53 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0203
- 477. [Vinnytska Murafa Catholic monastery Gate and walls-7.jpg](https://commons.wikimedia.org/?curid=21359381) · Investigatio · 2010-09-13 10:33:57 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0207
- 478. [Vinnytska Murafa Catholic monastery Gate and walls-8.jpg](https://commons.wikimedia.org/?curid=21359384) · Investigatio · 2010-09-13 10:37:04 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0207
- 479. [Двір Домініканського монастиря P1530406 Мурафа.jpg](https://commons.wikimedia.org/?curid=153796637) · Posterrr · 2018-09-19 12:37:49 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 480. [Домініканський монастир (Мурафа) P1530355.jpg](https://commons.wikimedia.org/?curid=73172789) · Posterrr · 2018-09-19 12:20:36 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 481. [Домініканський монастир в Мурафі P1530356.jpg](https://commons.wikimedia.org/?curid=123617971) · Posterrr · 2018-09-19 12:20:36 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 482. [Домініканський монастир в Мурафі P1530363.jpg](https://commons.wikimedia.org/?curid=81895904) · Posterrr · 2018-09-19 12:23:44 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 483. [Домініканський монастир Мурафа.jpg](https://commons.wikimedia.org/?curid=176445937) · Oleksandr Malyon · 2025-08-09 16:08:24 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 484. [Домініканський монастир у с. Мурафа.jpg](https://commons.wikimedia.org/?curid=138415674) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 485. [Домініканський монастир. Мурафа (17).jpg](https://commons.wikimedia.org/?curid=51411397) · Neovitaha777 · 2016-07-23 15:20:44 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 486. [Костел Непорочного Зачаття Діви Марії. 1627 р. с. Мурафа. Двір..JPG](https://commons.wikimedia.org/?curid=36172366) · Earanta · 2014-10-07 13:11:52 · Власна · CC BY-SA 4.0 · Костьол Безпорочного Зачаття Діви Марії, Мурафа, вул. Дружби,72
- 487. [Монастир домініканців в Мурафі P1530393.jpg](https://commons.wikimedia.org/?curid=123617972) · Posterrr · 2018-09-19 12:34:06 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 488. [Мурафа P1530364 Домініканський монастир.jpg](https://commons.wikimedia.org/?curid=138732925) · Posterrr · 2018-09-19 12:24:33 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 489. [Мурафа, вул. Дружби 72, Домініканський монастир (мур.).jpg](https://commons.wikimedia.org/?curid=62773317) · Prymasal · 2017-09-16 11:30:46 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 490. [Мурафа, Домініканський монастир (Panorama1).jpg](https://commons.wikimedia.org/?curid=94200368) · Posterrr · 2018-09-19 12:23:44 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 491. [Мурафа, Домініканський монастир (розпис 1).jpg](https://commons.wikimedia.org/?curid=62778977) · Prymasal · 2017-09-16 11:21:50 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 492. [Мурафа, Домініканський монастир, (розпис 2).jpg](https://commons.wikimedia.org/?curid=62778978) · Prymasal · 2017-09-16 11:22:02 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 493. [Мурафа, Домініканський монастир.jpg](https://commons.wikimedia.org/?curid=72872745) · Prymasal · 2017-09-16 11:57:35 · Власна · CC BY-SA 4.0 · Домініканський монастир (мур.), Мурафа, вул. Дружби,72
- 494. [Мурафа. Домініканський монастир P1530397.jpg](https://commons.wikimedia.org/?curid=81895905) · Posterrr · 2018-09-19 12:35:16 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 495. [С. Мурафа, Домініканський монастир 1.jpg](https://commons.wikimedia.org/?curid=138415670) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 496. [С. Мурафа, Домініканський монастир.jpg](https://commons.wikimedia.org/?curid=138415668) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72
- 497. [Село Мурафа, Домініканський монастир.jpg](https://commons.wikimedia.org/?curid=138415669) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Домініканський монастир, Мурафа, вул. Дружби, 72

**498–504 · Category:Monument to 326 Soviet soldiers-compatriots in Murafa**

- 498. [P1530476 Мурафа (Шаргородський район).jpg](https://commons.wikimedia.org/?curid=73172973) · Posterrr · 2018-09-19 13:24:12 · Власна · CC BY-SA 4.0 · Пам’ятник 326 воїнам – односельчанам, загиблим на фронтах ВВВ, Мурафа, кол. Жданово, при в’їзді в село
- 499. [Vinnytska Murafa WWII memo.jpg](https://commons.wikimedia.org/?curid=21359419) · Investigatio · 2010-09-13 10:54:06 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0028
- 500. [Мурафа (Шаргородський район) P1530476.jpg](https://commons.wikimedia.org/?curid=81896722) · Posterrr · 2018-09-19 13:24:12 · Власна · CC BY-SA 4.0 · Пам'ятник 326 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Мурафа, колишнє Жданово, при в'їзді в село
- 501. [Мурафа, Пам’ятник 326 воїнам – односельчанам загиблим на фронтах ВВВ.jpg](https://commons.wikimedia.org/?curid=62773202) · Prymasal · 2017-09-16 11:42:12 · Власна · CC BY-SA 4.0 · Пам’ятник 326 воїнам – односельчанам, загиблим на фронтах ВВВ, Мурафа, кол. Жданово, при в’їзді в село
- 502. [Мурафа, Пам’ятник воїнам – односельчанам загиблим на фронтах ВВВ.jpg](https://commons.wikimedia.org/?curid=73263379) · Prymasal · 2017-09-16 11:41:46 · Власна · CC BY-SA 4.0 · Пам’ятник 326 воїнам – односельчанам, загиблим на фронтах ВВВ, Мурафа, кол. Жданово, при в’їзді в село
- 503. [Пам'ятник 326 воїнам-односельчанам, загиблим на фронтах ВВв с. Мурафа, фрагмент.jpg](https://commons.wikimedia.org/?curid=84568889) · Кирилий · 2019-12-01 15:50:25 · Власна · CC BY-SA 4.0 · Пам'ятник 326 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Мурафа, колишнє Жданово, при в'їзді в село
- 504. [Пам'ятник 326 воїнам-односельчанам, загиблим на фронтах ВВв с. Мурафа.jpg](https://commons.wikimedia.org/?curid=84568890) · Кирилий · 2019-12-01 15:50:33 · Власна · CC BY-SA 4.0 · Пам'ятник 326 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Мурафа, колишнє Жданово, при в'їзді в село

**505–507 · Category:Joachim Karol Potocki**

- 505. [Ijachim Karal Patocki. Іяхім Караль Патоцкі (XVIII).jpg](https://commons.wikimedia.org/?curid=121642522) · AnonymousUnknown author · 18th centurydate QS:P571,+1750-00-00T00:00:00Z/7 · Muzeum Pałacu Króla Jana III w Wilanowie · Public domain
- 506. [Joachim Karol Potocki.PNG](https://commons.wikimedia.org/?curid=17429336) · Unidentified painter · 18th centurydate QS:P571,+1750-00-00T00:00:00Z/7 · [Джерело](http://www.grocholski.civ.pl/2008/galerie-zdjec/inne-zdjecia.html) · Public domain
- 507. [Nieznany malarz polski - Portrait of Joachim Karol Potocki (before 1728–1791) - MP 3456 MNW - National Museum in Warsaw.jpg](https://commons.wikimedia.org/?curid=99920309) · anonymous · between 1780 and 1785date QS:P,+1780-00-00T00:00:00Z/8,P1319,+1780-00-00T00:00:00Z/9,P1326,+1785-00-00T00:00:00Z/9 · National Museum in Warsaw · Public domain

**508–509 · Category:Ancient settlement of Chernyakhov culture (eastern), Nosykivka**

- 508. [Носиківка черняхівське ІІ 01.jpg](https://commons.wikimedia.org/?curid=110077434) · Михайло Потупчик · 2018-09-13 12:34:13 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Носиківка, східна околиця села
- 509. [Носиківка черняхівське ІІ 02.jpg](https://commons.wikimedia.org/?curid=110077432) · Михайло Потупчик · 2018-09-13 12:34:17 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Носиківка, східна околиця села

**510–514 · Category:Ancient settlement of Chernyakhov culture (southern), Nosykivka**

- 510. [Носиківка черняхівське І 01.jpg](https://commons.wikimedia.org/?curid=110077394) · Михайло Потупчик · 2018-09-13 12:34:34 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Носиківка, південна околиця села
- 511. [Носиківка черняхівське І 02.jpg](https://commons.wikimedia.org/?curid=110077395) · Михайло Потупчик · 2018-09-13 12:58:26 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Носиківка, південна околиця села
- 512. [Носиківка черняхівське І 03.jpg](https://commons.wikimedia.org/?curid=110077392) · Михайло Потупчик · 2018-09-13 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Носиківка, південна околиця села
- 513. [Носиківка черняхівське І 04.jpg](https://commons.wikimedia.org/?curid=110077397) · Михайло Потупчик · 2018-09-13 12:58:29 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Носиківка, південна околиця села
- 514. [Носиківка черняхівське І 05.jpg](https://commons.wikimedia.org/?curid=110077398) · Михайло Потупчик · 2018-09-13 12:58:33 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Носиківка, південна околиця села

**515 · Category:Monument to Soviet soldiers-countrymen in Nosykivka**

- 515. [Носиківка Пам'ятник.jpg](https://commons.wikimedia.org/?curid=82599451) · PhotoDocumentalist · 2019-09-04 19:40:04 · Власна · CC BY-SA 4.0 · Пам'ятник 155 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Носиківка, вул. Леніна

**516–517 · Category:Ancient settlement of Chernyakhov culture (No. 72), Pasynky**

- 516. [Пасинки черняхівське 01.jpg](https://commons.wikimedia.org/?curid=110077554) · Михайло Потупчик · 2018-09-13 14:07:19 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села
- 517. [Пасинки черняхівське 02.jpg](https://commons.wikimedia.org/?curid=110077555) · Михайло Потупчик · 2018-09-13 14:07:21 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села

**518–524 · Category:Ancient settlement of Chernyakhov culture (No. 73), Pasynky**

- 518. [Пасинки черняхівське ІІ 01.jpg](https://commons.wikimedia.org/?curid=110077654) · Михайло Потупчик · 2018-09-13 13:38:32 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села
- 519. [Пасинки черняхівське ІІ 02.jpg](https://commons.wikimedia.org/?curid=110077652) · Михайло Потупчик · 2018-09-13 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села
- 520. [Пасинки черняхівське ІІ 03.jpg](https://commons.wikimedia.org/?curid=110077655) · Михайло Потупчик · 2018-09-13 13:38:34 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села
- 521. [Пасинки черняхівське ІІ 04.jpg](https://commons.wikimedia.org/?curid=110077659) · Михайло Потупчик · 2018-09-13 13:38:37 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села
- 522. [Пасинки черняхівське ІІ 05.jpg](https://commons.wikimedia.org/?curid=110077660) · Михайло Потупчик · 2018-09-13 13:38:40 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села
- 523. [Пасинки черняхівське ІІ 06.jpg](https://commons.wikimedia.org/?curid=110077663) · Михайло Потупчик · 2018-09-13 13:38:43 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села
- 524. [Пасинки черняхівське ІІ 07.jpg](https://commons.wikimedia.org/?curid=110077665) · Михайло Потупчик · 2018-09-13 13:38:46 · Власна · CC BY-SA 4.0 · Поселення черняхівської культури, Пасинки, на південний захід від села

**525–530 · Category:Ancient settlement of Trypillia culture (No. 71), Pasynky**

- 525. [Пасинки трипільське І 01.jpg](https://commons.wikimedia.org/?curid=110077497) · Михайло Потупчик · 2018-09-13 13:31:47 · Власна · CC BY-SA 4.0 · Поселення трипільської культури, Пасинки,
- 526. [Пасинки трипільське І 02.jpg](https://commons.wikimedia.org/?curid=110077499) · Михайло Потупчик · 2018-09-13 13:31:50 · Власна · CC BY-SA 4.0 · Поселення трипільської культури, Пасинки,
- 527. [Пасинки трипільське І 03.jpg](https://commons.wikimedia.org/?curid=110077496) · Михайло Потупчик · 2018-09-13 13:31:55 · Власна · CC BY-SA 4.0 · Поселення трипільської культури, Пасинки,
- 528. [Пасинки трипільське І 04.jpg](https://commons.wikimedia.org/?curid=110077512) · Михайло Потупчик · 2018-09-13 13:32:19 · Власна · CC BY-SA 4.0 · Поселення трипільської культури, Пасинки,
- 529. [Пасинки трипільське І 05.jpg](https://commons.wikimedia.org/?curid=110077505) · Михайло Потупчик · 2018-09-13 13:32:22 · Власна · CC BY-SA 4.0 · Поселення трипільської культури, Пасинки,
- 530. [Пасинки трипільське І 06.jpg](https://commons.wikimedia.org/?curid=110077503) · Михайло Потупчик · 2018-09-13 13:32:33 · Власна · CC BY-SA 4.0 · Поселення трипільської культури, Пасинки,

**531 · Category:Monument to Soviet soldiers-countrymen in Pasynky**

- 531. [Пасинки, пам. воїнам-односельчанам, загиблим на фронтах ВВВ.jpg](https://commons.wikimedia.org/?curid=94232693) · Каріна Ігорівна · 2020-09-19 · Зробила це фото сьогодні, за допомогою телефону. Перша публікація: Фото ще не було опубліковано у жодному місці. · CC BY-SA 4.0 · Це фото.

**532–538 · Category:World War II memorial in Penkivka**

- 532. [P1670218 Пеньківка.jpg](https://commons.wikimedia.org/?curid=81925527) · Posterrr · 2019-08-31 18:56:36 · Власна · CC BY-SA 4.0 · Пам'ятник 161 воїну-односельчанину, загиблому на фронтах Великої Вітчизняної війни, Пеньківка, в центрі села
- 533. [P1670220 Пеньківка (Шаргородський район).jpg](https://commons.wikimedia.org/?curid=94124524) · Posterrr · 2019-08-31 18:56:51 · Власна · CC BY-SA 4.0 · Пам'ятник 161 воїну-односельчанину, загиблому на фронтах Великої Вітчизняної війни, Пеньківка, в центрі села
- 534. [Vinnytska Pen'kivka WWII memo-1.jpg](https://commons.wikimedia.org/?curid=21359420) · Investigatio · 2010-09-13 16:21:59 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0031
- 535. [Vinnytska Pen'kivka WWII memo-2.jpg](https://commons.wikimedia.org/?curid=21359421) · Investigatio · 2010-09-13 16:21:48 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0031
- 536. [Пеньківка (Шаргородський район) P1670221.jpg](https://commons.wikimedia.org/?curid=124389876) · Posterrr · 2019-08-31 18:56:55 · Власна · CC BY-SA 4.0 · Пам'ятник 161 воїну-односельчанину, загиблому на фронтах Великої Вітчизняної війни, Пеньківка, в центрі села
- 537. [Пеньківка, в центрі села, Пам’ятник 161 воїну – односельчанину загиблим на фронтах ВВВ.jpg](https://commons.wikimedia.org/?curid=62773240) · Prymasal · 2017-09-16 14:13:12 · Власна · CC BY-SA 4.0 · Пам’ятник 161 воїну – односельчанину, загиблим на фронтах ВВВ, Пеньківка, в центрі села
- 538. [Пеньківка, Пам’ятник 161 воїну – односельчанину, загиблим на фронтах ВВВ.jpg](https://commons.wikimedia.org/?curid=73263391) · Prymasal · 2017-09-16 14:13:27 · Власна · CC BY-SA 4.0 · Пам’ятник 161 воїну – односельчанину, загиблим на фронтах ВВВ, Пеньківка, в центрі села

**539–540 · Category:Monument to 212 Soviet soldiers-countrymen in Plebanivka**

- 539. [Воїнам IMG 20180913 120232.jpg](https://commons.wikimedia.org/?curid=109802171) · Михайло Потупчик · 2018-09-13 12:02:32 · Власна · CC BY-SA 4.0 · Пам'ятник 212 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Плебанівка, при в'їзді в село
- 540. [Воїнам IMG 20180913 120246.jpg](https://commons.wikimedia.org/?curid=109802169) · Михайло Потупчик · 2018-09-13 12:02:46 · Власна · CC BY-SA 4.0 · Пам'ятник 212 воїнам-односельчанам, загиблим на фронтах Великої Вітчизняної війни, Плебанівка, при в'їзді в село

**541–553 · Category:Country estate in Rakhny-Lisovi**

- 541. Кат. [Main building of the country estate in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98715001)
- 542. Кат. [Memorial column to the victory over Ottoman Empire, Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98714972)
- 543. [Rakhnianskyi park (park architecture monument)](https://commons.wikimedia.org/?curid=79392593) — повтор № 34
- 544. [Будинок варти P1760525 Рахни-Лісові.jpg](https://commons.wikimedia.org/?curid=110023689) · Posterrr · 2020-08-22 11:23:28 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові, вул. Гагаріна
- 545. [Рахни-Лісові P1760546 Садиба Баланових.jpg](https://commons.wikimedia.org/?curid=93955469) · Posterrr · 2020-08-22 11:30:11 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові, вул. Гагаріна
- 546. [Родинна каплиця-усипальня Балабанових P1760535 Рахни-Лісові.jpg](https://commons.wikimedia.org/?curid=124660953) · Posterrr · 2020-08-22 11:27:14 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові, вул. Гагаріна
- 547. [Садиба Баланових 1.jpg](https://commons.wikimedia.org/?curid=62386080) · Михайло Потупчик · 2008-03-29 18:36:26 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові,
- 548. [Садиба Баланових 2.jpg](https://commons.wikimedia.org/?curid=62386081) · Михайло Потупчик · 2008-03-29 18:32:51 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові,
- 549. [Садиба Баланових 3.jpg](https://commons.wikimedia.org/?curid=62386082) · Михайло Потупчик · 2008-03-29 18:33:18 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові,
- 550. [Садиба Баланових 4.jpg](https://commons.wikimedia.org/?curid=62386084) · Михайло Потупчик · 2008-03-29 18:34:00 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові,
- 551. [Садиба Баланових 5.jpg](https://commons.wikimedia.org/?curid=62386085) · Михайло Потупчик · 2008-03-29 18:35:04 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові,
- 552. [Садиба Баланових 6.jpg](https://commons.wikimedia.org/?curid=62386087) · Михайло Потупчик · 2008-03-29 18:35:46 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові,
- 553. [Садиба Баланових 7.jpg](https://commons.wikimedia.org/?curid=62386086) · Михайло Потупчик · 2008-03-29 18:35:14 · Власна · CC BY-SA 4.0 · Садиба Баланових, Рахни-Лісові,

**554–558 · Category:Cultural heritage monuments in Rakhny-Lisovi**

- 554. [Country estate in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=73671388) — повтор № 125
- 555. [Main building of the country estate in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98715001) — повтор № 541
- 556. [Rakhnianskyi park (park architecture monument)](https://commons.wikimedia.org/?curid=79392593) — повтор № 34
- 557. [Memorial column to the victory over Ottoman Empire, Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98714972) — повтор № 542
- 558. Кат. [World War II memorial in Rakhny-Lisovi](https://commons.wikimedia.org/?curid=98715038)

**559–593 · Category:Church of the Nativity of the Theotokos, Sloboda-Sharhorodska**

- 559. [Слобода-Шаргородська P1530638 Церква Різдва Богородиці.jpg](https://commons.wikimedia.org/?curid=153796978) · Posterrr · 2018-09-19 14:45:16 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 560. [Слобода-Шаргородська P1530640 Церква Різдва Богородиці.jpg](https://commons.wikimedia.org/?curid=138732731) · Posterrr · 2018-09-19 14:45:44 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 561. [Слобода-Шаргородська P1530647 Церква Різдва Богородиці.jpg](https://commons.wikimedia.org/?curid=123632255) · Posterrr · 2018-09-19 14:48:35 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 562. [Слобода-Шаргородська, Церква Різдва Богородиці P1530641.jpg](https://commons.wikimedia.org/?curid=72979760) · Posterrr · 2018-09-19 14:46:02 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці (дер.), Слобода-Шаргородська, вул. Космонавтів,1
- 563. [Фото 2014, добудована дзвіниця і головна баня.jpg](https://commons.wikimedia.org/?curid=176247345) · Secret ua · 2014-06-28 10:40:33 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 564. [Фото 2014, загальний план.jpg](https://commons.wikimedia.org/?curid=176247346) · Secret ua · 2014-06-28 10:39:31 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 565. [Фото 2014, основний об'єм з добудованою дзвіницею.jpg](https://commons.wikimedia.org/?curid=176247347) · Secret ua · 2014-06-28 10:40:07 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 566. [Хрести церкви Різдва Богородиці P1530639 Слобода-Шаргородська.jpg](https://commons.wikimedia.org/?curid=94176228) · Posterrr · 2018-09-19 14:45:22 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 567. [Церква Різдва Богородиці с. Слобода Шаргородська 01.jpg](https://commons.wikimedia.org/?curid=176203399) · Михайло Потупчик · 2009-06-18 12:11:40 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 568. [Церква Різдва Богородиці с. Слобода Шаргородська 02.jpg](https://commons.wikimedia.org/?curid=176203394) · Михайло Потупчик · 2009-06-18 12:08:22 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 569. [Церква Різдва Богородиці с. Слобода Шаргородська 03.jpg](https://commons.wikimedia.org/?curid=176203395) · Михайло Потупчик · 2009-06-18 12:09:04 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 570. [Церква Різдва Богородиці с. Слобода Шаргородська 04.jpg](https://commons.wikimedia.org/?curid=176203400) · Михайло Потупчик · 2009-06-18 12:09:39 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 571. [Церква Різдва Богородиці с. Слобода Шаргородська 05.jpg](https://commons.wikimedia.org/?curid=176203398) · Михайло Потупчик · 2009-06-18 12:10:08 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 572. [Церква Різдва Богородиці с. Слобода Шаргородська 06.jpg](https://commons.wikimedia.org/?curid=176203403) · Михайло Потупчик · 2009-05-12 14:44:28 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 573. [Церква Різдва Богородиці с. Слобода Шаргородська 07.jpg](https://commons.wikimedia.org/?curid=176203402) · Михайло Потупчик · 2009-05-12 14:44:36 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 574. [Церква Різдва Богородиці с. Слобода Шаргородська 08.jpg](https://commons.wikimedia.org/?curid=176203407) · Михайло Потупчик · 2009-05-12 14:44:50 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 575. [Церква Різдва Богородиці с. Слобода Шаргородська 09.jpg](https://commons.wikimedia.org/?curid=176203406) · Михайло Потупчик · 2009-05-12 14:45:05 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 576. [Церква Різдва Богородиці с. Слобода Шаргородська 10.jpg](https://commons.wikimedia.org/?curid=176203405) · Михайло Потупчик · 2009-05-12 14:45:06 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 577. [Церква Різдва Богородиці с. Слобода Шаргородська 11.jpg](https://commons.wikimedia.org/?curid=176203411) · Михайло Потупчик · 2009-05-12 14:45:07 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 578. [Церква Різдва Богородиці с. Слобода Шаргородська 12.jpg](https://commons.wikimedia.org/?curid=176203414) · Михайло Потупчик · 2009-05-12 14:45:29 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 579. [Церква Різдва Богородиці с. Слобода Шаргородська 13.jpg](https://commons.wikimedia.org/?curid=176203416) · Михайло Потупчик · 2009-05-12 14:45:37 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 580. [Церква Різдва Богородиці с. Слобода Шаргородська 14.jpg](https://commons.wikimedia.org/?curid=176203418) · Михайло Потупчик · 2009-05-12 14:46:07 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 581. [Церква Різдва Богородиці с. Слобода Шаргородська 15.jpg](https://commons.wikimedia.org/?curid=176203419) · Михайло Потупчик · 2009-05-12 14:46:11 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 582. [Церква Різдва Богородиці с. Слобода Шаргородська 16.jpg](https://commons.wikimedia.org/?curid=176203420) · Михайло Потупчик · 2009-05-12 14:46:17 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 583. [Церква Різдва Богородиці с. Слобода Шаргородська 17.jpg](https://commons.wikimedia.org/?curid=176203423) · Михайло Потупчик · 2009-05-12 14:46:32 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 584. [Церква Різдва Богородиці с. Слобода Шаргородська 18.jpg](https://commons.wikimedia.org/?curid=176203424) · Михайло Потупчик · 2009-05-12 14:46:42 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 585. [Церква Різдва Богородиці с. Слобода Шаргородська 19.jpg](https://commons.wikimedia.org/?curid=176203425) · Михайло Потупчик · 2009-05-12 14:47:10 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 586. [Церква Різдва Богородиці с. Слобода Шаргородська 20.jpg](https://commons.wikimedia.org/?curid=176203431) · Михайло Потупчик · 2009-05-12 14:47:24 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 587. [Церква Різдва Богородиці с. Слобода Шаргородська 21.jpg](https://commons.wikimedia.org/?curid=176203432) · Михайло Потупчик · 2009-05-12 14:47:27 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 588. [Церква Різдва Богородиці с. Слобода Шаргородська 22.jpg](https://commons.wikimedia.org/?curid=176203433) · Михайло Потупчик · 2009-05-12 14:47:34 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 589. [Церква Різдва Богородиці с. Слобода Шаргородська 23.jpg](https://commons.wikimedia.org/?curid=176203442) · Михайло Потупчик · 2009-05-12 14:47:43 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 590. [Церква Різдва Богородиці с. Слобода Шаргородська 24.jpg](https://commons.wikimedia.org/?curid=176203444) · Михайло Потупчик · 2009-05-12 14:47:54 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 591. [Церква Різдва Богородиці с. Слобода Шаргородська 25.jpg](https://commons.wikimedia.org/?curid=176203441) · Михайло Потупчик · 2009-05-12 14:48:11 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 592. [Церква Різдва Богородиці с. Слобода Шаргородська 26.jpg](https://commons.wikimedia.org/?curid=176203462) · Михайло Потупчик · 2009-05-12 14:48:25 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1
- 593. [Церква Різдва Богородиці Слобода-Шаргородська.jpg](https://commons.wikimedia.org/?curid=176446127) · Oleksandr Malyon · 2025-08-09 16:09:03 · Власна · CC BY-SA 4.0 · Церква Різдва Богородиці, Слобода-Шаргородська, вул. Космонавтів, 1

**594–599 · Category:Turkish column in Sloboda-Sharhorodska**

- 594. [Так званий Турецький стовп P1530629 Слобода-Шаргородська.jpg](https://commons.wikimedia.org/?curid=138732760) · Posterrr · 2018-09-19 14:37:53 · Власна · CC BY-SA 4.0 · Турецький стовп, Слобода-Шаргородська, вул. Леніна
- 595. [Турецький стовп (Слобода-Шаргородська) P1530627.jpg](https://commons.wikimedia.org/?curid=72979550) · Posterrr · 2018-09-19 14:37:25 · Власна · CC BY-SA 4.0 · Турецький стовп, Слобода-Шаргородська,
- 596. [Турецький Стовп (Слобода—Шаргородська).jpg](https://commons.wikimedia.org/?curid=74874986) · Віталій Шалавінський · 2018-12-05 · Власна · CC BY-SA 4.0 · Турецький стовп, Слобода-Шаргородська, вул. Леніна
- 597. [Турецький стовп 11.jpg](https://commons.wikimedia.org/?curid=176445827) · Oleksandr Malyon · 2025-08-09 16:02:25 · Власна · CC BY-SA 4.0 · Турецький стовп, Слобода-Шаргородська, вул. Леніна
- 598. [Турецький стовп P1530622 Слобода-Шаргородська.jpg](https://commons.wikimedia.org/?curid=123632265) · Posterrr · 2018-09-19 14:36:00 · Власна · CC BY-SA 4.0 · Турецький стовп, Слобода-Шаргородська, вул. Леніна
- 599. [Турецький стовп P1530628 Слобода-Шаргородська.jpg](https://commons.wikimedia.org/?curid=94176230) · Posterrr · 2018-09-19 14:37:28 · Власна · CC BY-SA 4.0 · Турецький стовп, Слобода-Шаргородська, вул. Леніна

**600 · Category:Monument to Soviet soldiers-countrymen in Yukhymivka**

- 600. [Юхимівка, вул. Молодіжна, Пам’ятник 170 воїнам – односельчанам загиблим на фронтах ВВВ.jpg](https://commons.wikimedia.org/?curid=73009098) · Prymasal · 2017-09-16 10:31:40 · Власна · CC BY-SA 4.0 · Пам’ятник 170 воїнам – односельчанам, загиблим на фронтах ВВВ, Юхимівка, вул. Молодіжна

**601–603 · Category:Religious buildings in Sharhorod**

- 601. Кат. [Churches in Sharhorod](https://commons.wikimedia.org/?curid=73649997)
- 602. [Great synagogue in Sharhorod](https://commons.wikimedia.org/?curid=21351957) — повтор № 224
- 603. [Saint Nicholas monastery in Sharhorod](https://commons.wikimedia.org/?curid=21351973) — повтор № 227

**604–618 · Category:178 Heroiv Maidanu Street, Sharhorod**

- 604. [4. Шаргород (Жилий будинок в замку.jpg](https://commons.wikimedia.org/?curid=62169076) · Neovitaha777 · 2016-07-23 13:16:18 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Леніна,178
- 605. [4. Шаргород вул. Леніна,178.jpg](https://commons.wikimedia.org/?curid=51411307) · Neovitaha777 · 2016-07-23 13:16:57 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Леніна,178
- 606. [Vinnytska Shargorod Fortress house-1.jpg](https://commons.wikimedia.org/?curid=21351800) · Investigatio · 2010-09-13 13:10:56 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0182
- 607. [Vinnytska Shargorod Fortress house-2.jpg](https://commons.wikimedia.org/?curid=21351807) · Investigatio · 2010-09-13 13:11:20 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0182
- 608. [Vinnytska Shargorod Fortress house-3.jpg](https://commons.wikimedia.org/?curid=21351805) · Investigatio · 2010-09-13 13:11:09 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0182
- 609. [Vinnytska Shargorod Fortress house-4.jpg](https://commons.wikimedia.org/?curid=21351806) · Investigatio · 2010-09-13 12:51:44 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0182
- 610. [Будинок в замку P1530740 Шаргород.jpg](https://commons.wikimedia.org/?curid=123632457) · Posterrr · 2018-09-19 15:40:20 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178
- 611. [Жилий будинок в замку P1530738.jpg](https://commons.wikimedia.org/?curid=73128276) · Posterrr · 2018-09-19 15:40:02 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Леніна,178
- 612. [Жилий будинок в замку P1530744 Крізь штукатурку проглядають бійниці.jpg](https://commons.wikimedia.org/?curid=94204983) · Posterrr · 2018-09-19 15:41:23 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178
- 613. [Жилий будинок в замку Шаргород.jpg](https://commons.wikimedia.org/?curid=176445092) · Oleksandr Malyon · 2025-08-09 13:20:27 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178
- 614. [Житловий будинок Яна Замойського 14 травня 2025 р. 01.jpg](https://commons.wikimedia.org/?curid=201999510) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178
- 615. [Житловий будинок Яна Замойського 14 травня 2025 р. 02.jpg](https://commons.wikimedia.org/?curid=201999513) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178
- 616. [Житловий будинок Яна Замойського 14 травня 2025 р. 03.jpg](https://commons.wikimedia.org/?curid=201999512) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178
- 617. [Житловий будинок Яна Замойського 14 травня 2025 р. 04.jpg](https://commons.wikimedia.org/?curid=201999514) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178
- 618. [Житловий будинок Яна Замойського 14 травня 2025 р. 05.jpg](https://commons.wikimedia.org/?curid=201999515) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Жилий будинок в замку, Шаргород, вул. Героїв Майдану (Леніна), 178

**619–629 · Category:33 Sviato-Mykolaivska Street, Sharhorod**

- 619. [20150606162245 Шаргород 01.jpg](https://commons.wikimedia.org/?curid=73191485) · Luda.slominska · 2015-06-06 16:22:45 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 620. [20150606162245 Шаргород 02.jpg](https://commons.wikimedia.org/?curid=73191486) · Luda.slominska · 2015-06-06 16:25:16 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 621. [20150606162245 Шаргород 05.jpg](https://commons.wikimedia.org/?curid=73191487) · Luda.slominska · 2015-06-06 16:29:51 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 622. [20150606162245 Шаргород 08.jpg](https://commons.wikimedia.org/?curid=73191491) · Luda.slominska · 2015-06-06 16:33:12 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 623. [Єврейська забудова (Шаргород) — житловий будинок із верандою на стовпах 02.jpg](https://commons.wikimedia.org/?curid=202348229) · Sashe.ph · 2026-02-01 16:13:54 · Власна · CC BY-SA 4.0 · Традиційна подільська єврейська оселя під вальмовим дахом із прибудованою дерев'яною відкритою галереєю (верандою-сукою). Заїзд, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 33
- 624. [Єврейська забудова (Шаргород) — житловий будинок із верандою на стовпах.jpg](https://commons.wikimedia.org/?curid=202348227) · Sashe.ph · 2026-02-01 16:13:45 · Власна · CC BY-SA 4.0 · Традиційна подільська єврейська оселя під вальмовим дахом із прибудованою дерев'яною відкритою галереєю (верандою-сукою). Заїзд, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 33
- 625. [Єврейська забудова (Шаргород) — житловий будинок із дерев'яними віконницями.jpg](https://commons.wikimedia.org/?curid=202348225) · Sashe.ph · 2026-02-01 16:13:30 · Власна · CC BY-SA 4.0 · Історичний одноповерховий будинок на високому цоколі з вапняку зі збереженими дерев'яними віконницями. Заїзд, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 33
- 626. [Єврейська забудова (Шаргород) — житловий будинок із фронтоном.jpg](https://commons.wikimedia.org/?curid=202348226) · Sashe.ph · 2026-02-01 16:14:12 · Власна · CC BY-SA 4.0 · Традиційний єврейський житловий будинок штетлу з фігурним трикутним аттиком над входом та настінним диким виноградом. Заїзд, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 33
- 627. [Будівля в Шаргороді.jpg](https://commons.wikimedia.org/?curid=138416184) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 33
- 628. [Заїзд P1530572 Шаргород.jpg](https://commons.wikimedia.org/?curid=94202878) · Posterrr · 2018-09-19 14:16:00 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 33
- 629. [Заїзд P1530575.jpg](https://commons.wikimedia.org/?curid=73128251) · Posterrr · 2018-09-19 14:16:11 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33

**630–649 · Category:70 Sviato-Mykolaivska Street, Sharhorod**

- 630. [20150606162245 Шаргород 04.jpg](https://commons.wikimedia.org/?curid=73191488) · Luda.slominska · 2015-06-06 16:28:31 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 631. [20150606162245 Шаргород 06.jpg](https://commons.wikimedia.org/?curid=73191489) · Luda.slominska · 2015-06-06 16:31:37 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 632. [20150606162245 Шаргород 07.jpg](https://commons.wikimedia.org/?curid=73191490) · Luda.slominska · 2015-06-06 16:31:43 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 633. [4. Шаргород (Заїзд.jpg](https://commons.wikimedia.org/?curid=62169087) · Neovitaha777 · 2016-07-23 13:11:25 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса, 33
- 634. [P1530568 вул. Свято-Миколаївська (Карла Маркса), 70.jpg](https://commons.wikimedia.org/?curid=94204852) · Posterrr · 2018-09-19 14:13:50 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 635. [Vinnytska Shargorod Jews house str K Marksa 70-1.jpg](https://commons.wikimedia.org/?curid=21351824) · Investigatio · 2010-09-13 12:44:26 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0188
- 636. [Vinnytska Shargorod Jews house str K Marksa 70-2.jpg](https://commons.wikimedia.org/?curid=21351822) · Investigatio · 2010-09-13 12:44:47 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0185
- 637. [Вул. К. Маркса,70. Шаргород (31).jpg](https://commons.wikimedia.org/?curid=51411340) · Neovitaha777 · 2016-07-23 13:11:36 · Власна · CC BY-SA 4.0 · Заїзд, Шаргород, вул. К. Маркса,33
- 638. [Житловий будинок DSC09610 01.jpg](https://commons.wikimedia.org/?curid=110558106) · Михайло Потупчик · 2016-04-14 16:14:42 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 639. [Житловий будинок DSC09610 02.jpg](https://commons.wikimedia.org/?curid=110558108) · Михайло Потупчик · 2016-04-14 16:14:50 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 640. [Житловий будинок DSC09610 03.jpg](https://commons.wikimedia.org/?curid=110558107) · Михайло Потупчик · 2016-04-14 16:15:03 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 641. [Житловий будинок DSC09610 04.jpg](https://commons.wikimedia.org/?curid=110558113) · Михайло Потупчик · 2016-04-14 16:15:21 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 642. [Житловий будинок DSC09610 05.jpg](https://commons.wikimedia.org/?curid=110558116) · Михайло Потупчик · 2016-04-14 16:15:31 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 643. [Житловий будинок DSC09610 06.jpg](https://commons.wikimedia.org/?curid=110558119) · Михайло Потупчик · 2016-04-14 16:15:41 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 644. [Житловий будинок DSC09610 07.jpg](https://commons.wikimedia.org/?curid=110558120) · Михайло Потупчик · 2016-04-14 16:15:54 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 645. [Житловий будинок DSC09610 08.jpg](https://commons.wikimedia.org/?curid=110558123) · Михайло Потупчик · 2016-04-14 16:16:09 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 646. [Житловий будинок Будинок тітки Клари (Шаргород) — бічний фасад із заскленою верандою.jpg](https://commons.wikimedia.org/?curid=202345673) · Sashe.ph · 2026-02-01 16:09:26 · Власна · CC BY-SA 4.0 · Бічний фасад будинку з характерним вальмовим (напіввальмовим) дахом, дерев'яною верандою (сукою) та цокольним господарським ярусом. Житловий будинок, Шаргород, вул. Свято-Миколаївська (Карла Маркса), 70
- 647. [Житловий будинок Будинок тітки Клари (Шаргород) — головний фасад з галереєю.jpg](https://commons.wikimedia.org/?curid=202345672) · Sashe.ph · 2026-02-01 16:08:23 · Власна · CC BY-SA 4.0 · Головний фасад традиційного єврейського житлового будинку («будинок тітки Клари») на високому мурованому цоколі з відкритою дерев'яною галереєю на стовпах. Житловий…
- 648. [Т.зв. будинок тітки Клари P1530564.jpg](https://commons.wikimedia.org/?curid=73128533) · Posterrr · 2018-09-19 14:13:21 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. К. Маркса,70
- 649. [Т.зв. будинок тітки Клари P1530567.jpg](https://commons.wikimedia.org/?curid=73128527) · Posterrr · 2018-09-19 14:13:47 · Власна · CC BY-SA 4.0 · Житловий будинок, Шаргород, вул. К. Маркса,70

**650–662 · Category:Afghanistan War Memorial in Sharhorod**

- 650. [4. Шаргород (Братська могила.jpg](https://commons.wikimedia.org/?curid=62169104) · Neovitaha777 · 2016-07-23 12:55:08 · Власна · CC BY-SA 4.0 · Братська могила партизан, загиблих при звільненні села і пам’ятник 155 воїнам – односельчанам, загиблим на фронтах ВВВ, Шаргород, вул. Леніна
- 651. [4. Шаргород Пам’ятник воїнам - афганцям.jpg](https://commons.wikimedia.org/?curid=51411362) · Neovitaha777 · 2016-07-23 12:55:44 · Власна · CC BY-SA 4.0 · Пам’ятник воїнам - афганцям, Шаргород, вул. Леніна.
- 652. [Vinnytska Shargorod Afganistan memo.jpg](https://commons.wikimedia.org/?curid=21351799) · Investigatio · 2010-09-13 12:31:38 · Власна · CC BY-SA 3.0 · This is a photo of a monument in Ukraine, number: 05-253-0004
- 653. [Пам'ятник воїнам-афганцям DSC00116.jpg](https://commons.wikimedia.org/?curid=110557995) · Михайло Потупчик · 2017-05-23 13:45:14 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, Шаргород, вул. Героїв Майдану (Леніна)
- 654. [Пам'ятник воїнам-афганцям P1530530 Шаргород.jpg](https://commons.wikimedia.org/?curid=94202441) · Posterrr · 2018-09-19 13:59:21 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, Шаргород, вул. Героїв Майдану (Леніна)
- 655. [Пам'ятник воїнам-афганцям P1530531 Шаргород.jpg](https://commons.wikimedia.org/?curid=138732484) · Posterrr · 2018-09-19 13:59:25 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, Шаргород, вул. Героїв Майдану (Леніна)
- 656. [Пам'ятник воїнам-афганцям P1530532 Шаргород.jpg](https://commons.wikimedia.org/?curid=123632408) · Posterrr · 2018-09-19 13:59:28 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, Шаргород, вул. Героїв Майдану (Леніна)
- 657. [Пам'ятник воїнам-афганцям, статуя Архангела Михаїла 01.jpg](https://commons.wikimedia.org/?curid=202003195) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, з оновленим меморіальним знаком - статуя Архангела Михаїла, Шаргород, вул. Героїв Майдану (Леніна)
- 658. [Пам'ятник воїнам-афганцям, статуя Архангела Михаїла 02.jpg](https://commons.wikimedia.org/?curid=202003197) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, з оновленим меморіальним знаком - статуя Архангела Михаїла, Шаргород, вул. Героїв Майдану (Леніна)
- 659. [Пам'ятник воїнам-афганцям, статуя Архангела Михаїла 03.jpg](https://commons.wikimedia.org/?curid=202003196) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, з оновленим меморіальним знаком - статуя Архангела Михаїла, Шаргород, вул. Героїв Майдану (Леніна)
- 660. [Пам'ятник воїнам-афганцям, статуя Архангела Михаїла 04.jpg](https://commons.wikimedia.org/?curid=202003265) · Sashe.ph · 2025-05-30 13:59:35 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, з оновленим меморіальним знаком - статуя Архангела Михаїла, Шаргород , вул. Героїв Майдану (Леніна)
- 661. [Пам'ятник воїнам-афганцям, статуя Архангела Михаїла 05.jpg](https://commons.wikimedia.org/?curid=202003267) · Sashe.ph · 2025-05-30 13:59:35 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, з оновленим меморіальним знаком - статуя Архангела Михаїла, Шаргород , вул. Героїв Майдану (Леніна)
- 662. [Пам'ятник воїнам-афганцям, статуя Архангела Михаїла 06.jpg](https://commons.wikimedia.org/?curid=202003268) · Sashe.ph · 2025-05-30 13:59:35 · Власна · CC BY-SA 4.0 · Пам'ятник воїнам-афганцям, з оновленим меморіальним знаком - статуя Архангела Михаїла, Шаргород , вул. Героїв Майдану (Леніна)

**663–1000 · Category:Saint Florian church, Sharhorod**

- 663. [Fountain in Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=73650156) — повтор № 223
- 664. [Gates of Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=73650083) — повтор № 222
- 665. Кат. [Interior of Saint Florian church, Sharhorod](https://commons.wikimedia.org/?curid=124117593)
- 666. [Statue of Virgin Mary in Florian church, Sharhorod](https://commons.wikimedia.org/?curid=202073738) — повтор № 281
- 667. [20150606155122 - копия.jpg](https://commons.wikimedia.org/?curid=73191325) · Luda.slominska · 2015-06-06 15:51:22 · Власна · CC BY-SA 4.0 · Комплекс костелу Св.Флоріана Шарого (мур.), Шаргород, вул. Леніна,216
- 668. [20150606155207 - копия.jpg](https://commons.wikimedia.org/?curid=73191328) · Luda.slominska · 2015-06-06 15:52:08 · Власна · CC BY-SA 4.0 · Комплекс костелу Св.Флоріана Шарого (мур.), Шаргород, вул. Леніна,216
- 669. [4. Шаргород (5Костел Святого Флоріана.jpg](https://commons.wikimedia.org/?curid=62168942) · Neovitaha777 · 2016-07-23 13:54:19 · Власна · CC BY-SA 4.0 · Комплекс костелу Св.Флоріана Шарого (мур.), Шаргород, вул. Леніна,216
- 670. [4. Шаргород Костьол Св.Флоріана Шарого.jpg](https://commons.wikimedia.org/?curid=62168951) · Neovitaha777 · 2016-07-23 12:52:11 · Власна · CC BY-SA 4.0 · Костьол Св.Флоріана Шарого, Шаргород, вул. Леніна,216
- 671. [4. Шаргород Фонтан.jpg](https://commons.wikimedia.org/?curid=62169059) · Neovitaha777 · 2016-07-23 12:49:07 · Власна · CC BY-SA 4.0 · Фонтан, Шаргород, вул. Леніна, 216
- 672. [DSCN1939 Шаргород.jpg](https://commons.wikimedia.org/?curid=72428021) · V1snyk · 2018-05-01 12:45:11 · Власна · CC BY-SA 4.0 · This is a photo of a monument in Ukraine, number: 05-253-0181
- 673. [DSCN1947 Шаргород.jpg](https://commons.wikimedia.org/?curid=72428020) · V1snyk · 2018-05-01 12:50:06 · Власна · CC BY-SA 4.0 · This is a photo of a monument in Ukraine, number: 05-253-0181
- 674. [Shargcost.jpg](https://commons.wikimedia.org/?curid=55060100) · Redactor01 · 2017-01-16 · Власна · CC BY-SA 4.0 · План Костелу Святого Флоріана (Шаргород)
- 675. [Shargcostorda.jpg](https://commons.wikimedia.org/?curid=55175680) · Redactor01 · 2017-01-20 · Власна · CC BY-SA 4.0 · Шаргород костел Наполеон Орда
- 676. [St. Florian Catholic church P1530971.jpg](https://commons.wikimedia.org/?curid=73128082) · Posterrr · 2018-09-19 17:42:54 · Власна · CC BY-SA 4.0 · Костьол Св.Флоріана Шарого, Шаргород, вул. Леніна,216
- 677. [Szarogród, kościół pw. św. Floriana P1530499.jpg](https://commons.wikimedia.org/?curid=123632253) · Posterrr · 2018-09-19 13:52:33 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 678. [Vinnytska Shargorod Kostel Floriana-1.jpg](https://commons.wikimedia.org/?curid=21351829) · Investigatio · 2010-09-13 13:53:22 · Власна · CC BY-SA 3.0 · Szarogród - kościół rzymskokatolicki pw. Świętego Floriana
- 679. [Vinnytska Shargorod Kostel Floriana-2.jpg](https://commons.wikimedia.org/?curid=21351836) · Investigatio · 2010-09-13 13:57:46 · Власна · CC BY-SA 3.0 · Szarogród - kościół rzymskokatolicki pw. Świętego Floriana
- 680. [Інтер'єр костелу 2024.jpg](https://commons.wikimedia.org/?curid=153466126) · Secret ua · 2024-06-08 18:30:13 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 681. [Барильєфне пано "Хресна дорога" у фоє монастиря костелу Святого Флоріана.jpg](https://commons.wikimedia.org/?curid=202340266) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Барильєфне пано "Хресна дорога" у фоє монастиря костелу Святого Флоріана. Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 682. [Брама вхідна.jpg](https://commons.wikimedia.org/?curid=110525972) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 683. [Вечірнє фото.jpg](https://commons.wikimedia.org/?curid=153466125) · Secret ua · 2024-06-08 18:15:34 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 684. [Ворота вхідної брами костелу.jpg](https://commons.wikimedia.org/?curid=110525979) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 685. [Вхідна брама до костелу.jpg](https://commons.wikimedia.org/?curid=110525970) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 686. [Вхідна брама костелу , вид з середини костельного двору.jpg](https://commons.wikimedia.org/?curid=110525964) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 687. [Гетсиманський сад 02.jpg](https://commons.wikimedia.org/?curid=202002609) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 688. [Двір костелу.jpg](https://commons.wikimedia.org/?curid=110525945) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 689. [Комплекс костел Святого Флоріана Шарого, Шаргород.jpg](https://commons.wikimedia.org/?curid=138416025) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 690. [Комплекс костел Святого Флоріана Шарого.jpg](https://commons.wikimedia.org/?curid=138416027) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 691. [Комплекс костелу Св.Флоріана Шарого P1530498.jpg](https://commons.wikimedia.org/?curid=73200644) · Posterrr · 2018-09-19 13:52:19 · Власна · CC BY-SA 4.0 · Комплекс костелу Св.Флоріана Шарого (мур.), Шаргород, вул. Леніна,216
- 692. [Комплекс костелу Св.Флоріана Шарого. Шаргород (58).jpg](https://commons.wikimedia.org/?curid=51411265) · Neovitaha777 · 2016-07-23 13:55:32 · Власна · CC BY-SA 4.0 · Комплекс костелу Св.Флоріана Шарого (мур.), Шаргород, вул. Леніна,216
- 693. [Комплекс костелу Святого Флоріана Шарого.jpg](https://commons.wikimedia.org/?curid=202087607) · Наталія777 · 2026-06-19 09:21:07 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 694. [Копія Туринської плащаниці (костел Св. Флоріана, Шаргород) 01.jpg](https://commons.wikimedia.org/?curid=202213882) · Sashe.ph · 2026-10-24 15:51:51 · Власна · CC BY-SA 4.0 · Копія Туринської плащаниці Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 695. [Копія Туринської плащаниці (костел Св. Флоріана, Шаргород) 02.jpg](https://commons.wikimedia.org/?curid=202213881) · Sashe.ph · 2026-10-24 15:54:10 · Власна · CC BY-SA 4.0 · Копія Туринської плащаниці Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 696. [Копія Туринської плащаниці (костел Св. Флоріана, Шаргород) 03.jpg](https://commons.wikimedia.org/?curid=202213883) · Sashe.ph · 2026-10-24 15:55:51 · Власна · CC BY-SA 4.0 · Копія Туринської плащаниці Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 697. [Копія Туринської плащаниці (костел Св. Флоріана, Шаргород) 04.jpg](https://commons.wikimedia.org/?curid=202213886) · Sashe.ph · 2026-10-24 15:56:47 · Власна · CC BY-SA 4.0 · Копія Туринської плащаниці Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 698. [Копія Туринської плащаниці (костел Св. Флоріана, Шаргород) 05.jpg](https://commons.wikimedia.org/?curid=202213892) · Sashe.ph · 2026-10-24 15:57:14 · Власна · CC BY-SA 4.0 · Копія Туринської плащаниці Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 699. [Костел в Шаргороді.jpg](https://commons.wikimedia.org/?curid=24178441) · Петро Власенко · 2005-10 · [Джерело](http://ua.vlasenko.net/sharhorod/index.html) · CC BY-SA 3.0 · Опис містить відомості про оздоблення. Походження тексту не встановлене.
- 700. [Костел св. Флоріана місто Шаргород.jpg](https://commons.wikimedia.org/?curid=110525940) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 701. [Костел св. Флоріана Шаргород.jpg](https://commons.wikimedia.org/?curid=110525941) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 702. [Костел св. Флоріана, фасад.jpg](https://commons.wikimedia.org/?curid=110525935) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 703. [Костел св. Флоріана.jpg](https://commons.wikimedia.org/?curid=110525933) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 704. [Костел святого Флоріана (Шаргород) - портрет Яна Замойського.jpg](https://commons.wikimedia.org/?curid=202215154) · Sashe.ph · 2026-10-24 16:39:49 · Власна · CC BY-SA 4.0 · портрет Яна Замойського. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 705. [Костел святого Флоріана (Шаргород) - фігурка святого Франциска.jpg](https://commons.wikimedia.org/?curid=202214349) · Sashe.ph · 2026-10-24 16:09:15 · Власна · CC BY-SA 4.0 · Металева скульптура францисканського ченця (святого Франциска Ассізького) у вітрині релікварію. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 706. [Костел Святого Флоріана (Шаргород) P1530713.jpg](https://commons.wikimedia.org/?curid=153796740) · Posterrr · 2018-09-19 15:24:29 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 707. [Костел Святого Флоріана (Шаргород) P1530966.jpg](https://commons.wikimedia.org/?curid=153796746) · Posterrr · 2018-09-19 17:42:25 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 708. [Костел святого Флоріана (Шаргород) — ікона Ісуса Милосердного та процесійний хрест 01.jpg](https://commons.wikimedia.org/?curid=202215516) · Sashe.ph · 2026-10-24 16:28:05 · Власна · CC BY-SA 4.0 · Ікона Ісуса Милосердного («Jezu ufam Tobie») та дерев'яний хрест із мощовиком біля бічного вівтаря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 709. [Костел святого Флоріана (Шаргород) — ікона Ісуса Милосердного та процесійний хрест 02.jpg](https://commons.wikimedia.org/?curid=202215519) · Sashe.ph · 2026-10-24 16:28:17 · Власна · CC BY-SA 4.0 · Ікона Ісуса Милосердного («Jezu ufam Tobie») та дерев'яний хрест із мощовиком біля бічного вівтаря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 710. [Костел святого Флоріана (Шаргород) — ікона Ісуса Христа Назарейського (Ecce Homo) 01.jpg](https://commons.wikimedia.org/?curid=202215507) · Sashe.ph · 2026-10-24 16:30:02 · Власна · CC BY-SA 4.0 · Образ ув'язненого Христа у білому хітоні й терновому вінці (Ісус Назарейський / скорботний Спаситель зі скапулярієм ордену тринітаріїв на грудях)…
- 711. [Костел святого Флоріана (Шаргород) — ікона Ісуса Христа Назарейського (Ecce Homo) 02.jpg](https://commons.wikimedia.org/?curid=202215509) · Sashe.ph · 2026-10-24 16:30:33 · Власна · CC BY-SA 4.0 · Образ ув'язненого Христа у білому хітоні й терновому вінці (Ісус Назарейський / скорботний Спаситель зі скапулярієм ордену тринітаріїв на грудях)…
- 712. [Костел святого Флоріана (Шаргород) — ікона Навчання Богородиці святою Анною.jpg](https://commons.wikimedia.org/?curid=202216150) · Sashe.ph · 2026-10-24 15:27:23 · Власна · CC BY-SA 4.0 · «Виховання (навчання) Пресвятої Богородиці святою Анною» в різьбленій золоченій рамі головного ярусу бічного вівтаря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 713. [Костел святого Флоріана (Шаргород) — ікона Оплакування Христа (П'єта).jpg](https://commons.wikimedia.org/?curid=202216347) · Sashe.ph · 2026-10-24 15:28:20 · Власна · CC BY-SA 4.0 · Ікона «П'єта» (Оплакування Христа Богородицею) в білосніжній різьбленій рамі бічного вівтаря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 714. [Костел святого Флоріана (Шаргород) — ікона святого мученика Флоріана.jpg](https://commons.wikimedia.org/?curid=202216445) · Sashe.ph · 2026-10-24 16:11:56 · Власна · CC BY-SA 4.0 · Настінний образ святого Флоріана зі списом у римському військовому шоломі та обладунку. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 715. [Костел святого Флоріана (Шаргород) — ікона Явлення Богородиці святому Станіславу Костці.jpg](https://commons.wikimedia.org/?curid=202216444) · Sashe.ph · 2026-10-24 16:10:43 · Власна · CC BY-SA 4.0 · Вівтарний образ видіння Богородиці з Дитям Ісусом святому єзуїтському послушнику Станіславу Костці (у бічному вівтарі з реліквіями). Костьол, Шаргород, вул.…
- 716. [Костел святого Флоріана (Шаргород) — ажурна решітка конфесіоналу.jpg](https://commons.wikimedia.org/?curid=202216352) · Sashe.ph · 2026-10-24 15:30:03 · Власна · CC BY-SA 4.0 · Різьблена дерев'яна решітка-віконце сповідальниці для таїнства сповіді. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 717. [Костел святого Флоріана (Шаргород) — амвон (кафедра проповідника) 01.jpg](https://commons.wikimedia.org/?curid=202214563) · Sashe.ph · 2026-10-24 15:05:18 · Власна · CC BY-SA 4.0 · Дерев'яна різьблена кафедра проповідника (амвон) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 718. [Костел святого Флоріана (Шаргород) — амвон (кафедра проповідника) 02.jpg](https://commons.wikimedia.org/?curid=202214562) · Sashe.ph · 2026-10-24 15:04:54 · Власна · CC BY-SA 4.0 · Дерев'яна різьблена кафедра проповідника (амвон) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 719. [Костел святого Флоріана (Шаргород) — бічна каплиця з Розп'яттям.jpg](https://commons.wikimedia.org/?curid=202216346) · Sashe.ph · 2026-10-24 15:40:02 · Власна · CC BY-SA 4.0 · Пристінне Розп'яття у склепінчастій ніші бічної нави біля вхідного порталу. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 720. [Костел святого Флоріана (Шаргород) — бічна нава та барельєф Хресної дороги.jpg](https://commons.wikimedia.org/?curid=202216341) · Sashe.ph · 2026-10-24 15:31:29 · Власна · CC BY-SA 4.0 · Перспектива бічної нави з барельєфом стояння Хресної дороги та амвоном. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 721. [Костел святого Флоріана (Шаргород) — бічний вівтар Матері Божої Скорботної (П'єта).jpg](https://commons.wikimedia.org/?curid=202216151) · Sashe.ph · 2026-10-24 15:27:55 · Власна · CC BY-SA 4.0 · Бічний каплиplacement-вівтар з іконою «Оплакування Христа» (П'єта) в різьбленому бароковому обрамленні та статуєю Непорочного Серця Марії. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 722. [Костел святого Флоріана (Шаргород) — бічний вівтар Найсвятішого Серця Ісуса 01.jpg](https://commons.wikimedia.org/?curid=202215515) · Sashe.ph · 2026-10-24 16:01:18 · Власна · CC BY-SA 4.0 · Бічний вівтар Найсвятішого Серця Ісуса з іконою Ісуса Милосердного та ювілейним хрестом. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 723. [Костел святого Флоріана (Шаргород) — бічний вівтар Найсвятішого Серця Ісуса 02.jpg](https://commons.wikimedia.org/?curid=202215514) · Sashe.ph · 2026-10-24 16:01:47 · Власна · CC BY-SA 4.0 · Бічний вівтар Найсвятішого Серця Ісуса з іконою Ісуса Милосердного та ювілейним хрестом. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 724. [Костел святого Флоріана (Шаргород) — бічний вівтар святої Анни 01.jpg](https://commons.wikimedia.org/?curid=202216144) · Sashe.ph · 2026-10-24 15:25:26 · Власна · CC BY-SA 4.0 · Бічний вівтар святої Анни з іконою «Виховання Богородиці» та фігурою святого Йосипа з Дитятком у ніші аттика. Костьол, Шаргород, вул.…
- 725. [Костел святого Флоріана (Шаргород) — бічний вівтар святої Анни 02.jpg](https://commons.wikimedia.org/?curid=202216148) · Sashe.ph · 2026-10-24 15:26:53 · Власна · CC BY-SA 4.0 · Бічний вівтар святої Анни з іконою «Виховання Богородиці» та фігурою святого Йосипа з Дитятком у ніші аттика. Костьол, Шаргород, вул.…
- 726. [Костел святого Флоріана (Шаргород) — бічний вівтар.jpg](https://commons.wikimedia.org/?curid=202214325) · Sashe.ph · 2026-10-24 16:06:13 · Власна · CC BY-SA 4.0 · Бічний вівтар храму з іконою Богородиці та виставленими реліквіями. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 727. [Костел святого Флоріана (Шаргород) — внутрішній портал головного входу.jpg](https://commons.wikimedia.org/?curid=202216342) · Sashe.ph · 2026-10-24 15:38:20 · Власна · CC BY-SA 4.0 · Різьблений дерев'яний портал і двері головного входу до костелу з хрестом у люнеті. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 728. [Костел святого Флоріана (Шаргород) — вхідна зона та емпора з хорами.jpg](https://commons.wikimedia.org/?curid=202216443) · Sashe.ph · 2026-10-24 15:47:13 · Власна · CC BY-SA 4.0 · Вхідна частина нави: головний портал, бічні аркові ніші з розп'яттями та музичні хори (балюстрада емпори). Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 729. [Костел святого Флоріана (Шаргород) — головна нава, склепіння та хори з органом.jpg](https://commons.wikimedia.org/?curid=202215865) · Sashe.ph · 2026-10-24 15:11:07 · Власна · CC BY-SA 4.0 · Вид на центральну наву в бік музичних хорів: склепіння з розписами, люстри, амвон та органний проспект. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 730. [Костел святого Флоріана (Шаргород) — дарохранильниця (табернакулум).jpg](https://commons.wikimedia.org/?curid=202215719) · Sashe.ph · 2026-10-24 15:09:17 · Власна · CC BY-SA 4.0 · Дерев'яний неоготичний табернакулум (дарохранильниця) з колонами та свічниками на головному престолі. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 731. [Костел святого Флоріана (Шаргород) — дерев'яний сповідальницький конфесіонал 01.jpg](https://commons.wikimedia.org/?curid=202216350) · Sashe.ph · 2026-10-24 15:29:40 · Власна · CC BY-SA 4.0 · Класичний дерев'яний трисекційний конфесіонал (сповідальниця), увінчаний хрестом. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 732. [Костел святого Флоріана (Шаргород) — дерев'яний сповідальницький конфесіонал 02.jpg](https://commons.wikimedia.org/?curid=202216353) · Sashe.ph · 2026-10-24 15:30:49 · Власна · CC BY-SA 4.0 · Класичний дерев'яний трисекційний конфесіонал (сповідальниця), увінчаний хрестом. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 733. [Костел святого Флоріана (Шаргород) — загальний вигляд нави та вівтаря.jpg](https://commons.wikimedia.org/?curid=202216339) · Sashe.ph · 2026-10-24 15:35:23 · Власна · CC BY-SA 4.0 · Загальний вигляд центральної нави костелу: лави для вірян, люстри, склепіння та пресбітерій. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 734. [Костел святого Флоріана (Шаргород) — закрита сповідальниця (конфесіонал-кабіна) 02.jpg](https://commons.wikimedia.org/?curid=202216441) · Sashe.ph · 2026-10-24 15:59:54 · Власна · CC BY-SA 4.0 · Сучасний закритий дерев'яний конфесіонал із трикутним різьбленим щипцем (символ Святого Духа і палаючого Серця) та рельєфами на дверях. Костьол, Шаргород,…
- 735. [Костел святого Флоріана (Шаргород) — закрита сповідальниця (конфесіонал-кабіна).jpg](https://commons.wikimedia.org/?curid=202216442) · Sashe.ph · 2026-10-24 15:58:15 · Власна · CC BY-SA 4.0 · Сучасний закритий дерев'яний конфесіонал із трикутним різьбленим щипцем (символ Святого Духа і палаючого Серця) та рельєфами на дверях. Костьол, Шаргород,…
- 736. [Костел святого Флоріана (Шаргород) — літургійні крісла вівтарної частини.jpg](https://commons.wikimedia.org/?curid=202215720) · Sashe.ph · 2026-10-24 15:05:54 · Власна · CC BY-SA 4.0 · Історичні різьблені дерев'яні крісла (седілії) священнослужителів у пресбітерії. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 737. [Костел святого Флоріана (Шаргород) — меморіальна дошка отцю Максиміліану Туровському.jpg](https://commons.wikimedia.org/?curid=202215151) · Sashe.ph · 2026-10-24 15:21:30 · Власна · CC BY-SA 4.0 · Пам'ятна дошка репресованому настоятелю парафії о. Максиміліану Туровському та парафіянам, які загинули в 1930–1938 роках. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 738. [Костел святого Флоріана (Шаргород) — настінне Розп'яття в аркаді нави 01.jpg](https://commons.wikimedia.org/?curid=202216142) · Sashe.ph · 2026-10-24 15:24:38 · Власна · CC BY-SA 4.0 · Дерев'яне Розп'яття Христа у ніші бічної аркади костелу. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 739. [Костел святого Флоріана (Шаргород) — настінне Розп'яття в аркаді нави 02.jpg](https://commons.wikimedia.org/?curid=202216141) · Sashe.ph · 2026-10-24 15:24:52 · Власна · CC BY-SA 4.0 · Дерев'яне Розп'яття Христа у ніші бічної аркади костелу. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 740. [Костел святого Флоріана (Шаргород) — настінний дзвін біля захристії 01.jpg](https://commons.wikimedia.org/?curid=202214455) · Sashe.ph · 2026-10-24 15:06:26 · Власна · CC BY-SA 4.0 · Настінний літургійний дзвін із вишитою стрічкою біля входу до захристії костелу. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 741. [Костел святого Флоріана (Шаргород) — настінний дзвін біля захристії 02.jpg](https://commons.wikimedia.org/?curid=202214454) · Sashe.ph · 2026-10-24 15:06:34 · Власна · CC BY-SA 4.0 · Настінний літургійний дзвін із вишитою стрічкою біля входу до захристії костелу. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 742. [Костел святого Флоріана (Шаргород) — настінний дзвін біля захристії 03.jpg](https://commons.wikimedia.org/?curid=202214456) · Sashe.ph · 2026-10-24 15:07:09 · Власна · CC BY-SA 4.0 · Настінний літургійний дзвін із вишитою стрічкою біля входу до захристії костелу. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 743. [Костел святого Флоріана (Шаргород) — образ Розп'яття зі святим Франциском.jpg](https://commons.wikimedia.org/?curid=202216149) · Sashe.ph · 2026-10-24 15:26:19 · Власна · CC BY-SA 4.0 · Вівтарний образ обіймів Христа на Хресті зі святим Франциском (францисканська іконографія містичного розп'яття). Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 744. [Костел святого Флоріана (Шаргород) — образ Стигматизація святого Франциска.jpg](https://commons.wikimedia.org/?curid=202216145) · Sashe.ph · 2026-10-24 15:25:51 · Власна · CC BY-SA 4.0 · Настінна ікона «Стигматизація святого Франциска Ассізького» на пілоні нави. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 745. [Костел святого Флоріана (Шаргород) — орган на емпорі.jpg](https://commons.wikimedia.org/?curid=202215860) · Sashe.ph · 2026-10-24 15:11:33 · Власна · CC BY-SA 4.0 · Органний проспект із трубами на музичних хорах (емпорі) над вхідною частиною храму. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 746. [Костел святого Флоріана (Шаргород) — пресбітерій та головний вівтар 01.jpg](https://commons.wikimedia.org/?curid=202215709) · Sashe.ph · 2026-10-24 14:56:16 · Власна · CC BY-SA 4.0 · Інтер'єр пресбітерію: монументальний стінопис «Таємна вечеря», розписи склепіння та вівтарна огорожа. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 747. [Костел святого Флоріана (Шаргород) — пресбітерій та головний вівтар 02.jpg](https://commons.wikimedia.org/?curid=202215711) · Sashe.ph · 2026-10-24 15:02:53 · Власна · CC BY-SA 4.0 · Інтер'єр пресбітерію: монументальний стінопис «Таємна вечеря», розписи склепіння та вівтарна огорожа. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 748. [Костел святого Флоріана (Шаргород) — процесійна ферула Добрий Пастир.jpg](https://commons.wikimedia.org/?curid=202216340) · Sashe.ph · 2026-10-24 15:36:28 · Власна · CC BY-SA 4.0 · Неоготична процесійна ферула (переносний образ) з іконою Ісуса Христа — Доброго Пастиря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 749. [Костел святого Флоріана (Шаргород) — процесійна ферула Навчання Богородиці святою Анною 01.jpg](https://commons.wikimedia.org/?curid=202215876) · Sashe.ph · 2026-10-24 15:20:05 · Власна · CC BY-SA 4.0 · Двостороння процесійна ферула (переносний образ) зі сценою навчання отроковиці Марії святою Анною («Виховання Богородиці»). Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 750. [Костел святого Флоріана (Шаргород) — процесійна ферула Навчання Богородиці святою Анною 02.jpg](https://commons.wikimedia.org/?curid=202215883) · Sashe.ph · 2026-10-24 15:20:22 · Власна · CC BY-SA 4.0 · Двостороння процесійна ферула (переносний образ) зі сценою навчання отроковиці Марії святою Анною («Виховання Богородиці»). Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 751. [Костел святого Флоріана (Шаргород) — процесійна ферула святого Флоріана 01.jpg](https://commons.wikimedia.org/?curid=202215873) · Sashe.ph · 2026-10-24 15:18:08 · Власна · CC BY-SA 4.0 · Двостороння процесійна ферула (переносний вівтарний образ) із зображенням покровителя храму — святого мученика Флоріана у римському військовому обладунку. Костьол, Шаргород,…
- 752. [Костел святого Флоріана (Шаргород) — процесійна ферула святого Флоріана 02.jpg](https://commons.wikimedia.org/?curid=202215877) · Sashe.ph · 2026-10-24 15:19:17 · Власна · CC BY-SA 4.0 · Двостороння процесійна ферула (переносний вівтарний образ) із зображенням покровителя храму — святого мученика Флоріана у римському військовому обладунку. Костьол, Шаргород,…
- 753. [Костел святого Флоріана (Шаргород) — різьблений стілець у пресбітерії.jpg](https://commons.wikimedia.org/?curid=202215723) · Sashe.ph · 2026-10-24 15:09:29 · Власна · CC BY-SA 4.0 · Дерев'яний різьблений стілець літургійної служби з витими точеними ніжками у вівтарній частині. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 754. [Костел святого Флоріана (Шаргород) — релікварій блаженної Марти Вєцької.jpg](https://commons.wikimedia.org/?curid=202214357) · Sashe.ph · 2026-10-24 16:09:37 · Власна · CC BY-SA 4.0 · Релікварій із мощами блаженної Марти Вєцької (B. Marta Wiecka). Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 755. [Костел святого Флоріана (Шаргород) — релікварій святого Івана Павла II.jpg](https://commons.wikimedia.org/?curid=202214341) · Sashe.ph · 2026-10-24 16:08:35 · Власна · CC BY-SA 4.0 · елікварій святого Папи Івана Павла II з його фігурою. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 756. [Костел святого Флоріана (Шаргород) — релікварій святого Фаустина.jpg](https://commons.wikimedia.org/?curid=202214348) · Sashe.ph · 2026-10-24 16:08:49 · Власна · CC BY-SA 4.0 · Релікварій із мощами святого мученика (Rv. S. Faustyn) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 757. [Костел святого Флоріана (Шаргород) — релікварій святого Флоріана.jpg](https://commons.wikimedia.org/?curid=202214327) · Sashe.ph · 2026-10-24 16:07:51 · Власна · CC BY-SA 4.0 · Релікварій із часточкою мощей покровителя храму — святого Флоріана (Ex ossibus S. Floriani). Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 758. [Костел святого Флоріана (Шаргород) — релікварій у бічному вівтарі.jpg](https://commons.wikimedia.org/?curid=202214326) · Sashe.ph · 2026-10-24 16:04:13 · Власна · CC BY-SA 4.0 · Засклена вітрина-релікварій із реліквіями святих на престолі бічного вівтаря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 759. [Костел святого Флоріана (Шаргород) — релікварій Чесного Хреста.jpg](https://commons.wikimedia.org/?curid=202214339) · Sashe.ph · 2026-10-24 16:08:05 · Власна · CC BY-SA 4.0 · Релікварій у формі сонця з реліквією Чесного і Животворящого Хреста Господнього. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 760. [Костел святого Флоріана (Шаргород) — релікварійний мощовик у дерев'яному хресті.jpg](https://commons.wikimedia.org/?curid=202215508) · Sashe.ph · 2026-10-24 16:28:55 · Власна · CC BY-SA 4.0 · Засклена капсула з автентичною реліквією святого та сургучевою єпископською печаткою, вмонтована в дерев'яний хрест.. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 761. [Костел святого Флоріана (Шаргород) — релікварійний хрест.jpg](https://commons.wikimedia.org/?curid=202214343) · Sashe.ph · 2026-10-24 16:08:20 · Власна · CC BY-SA 4.0 · Фігурний бароковий релікварійний хрест із мощами святого. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 762. [Костел святого Флоріана (Шаргород) — скульптура святої на органних хорах.jpg](https://commons.wikimedia.org/?curid=202215872) · Sashe.ph · 2026-10-24 15:14:42 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 763. [Костел святого Флоріана (Шаргород) — скульптура святого Йосипа в аттику вівтаря.jpg](https://commons.wikimedia.org/?curid=202216147) · Sashe.ph · 2026-10-24 15:27:05 · Власна · CC BY-SA 4.0 · Скульптурна група святого Йосипа з Немовлям Ісусом в арковій ніші завершення бічного вівтаря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 764. [Костел святого Флоріана (Шаргород) — скульптура святого Йосипа з Дитятком Ісусом.jpg](https://commons.wikimedia.org/?curid=202215861) · Sashe.ph · 2026-10-24 15:22:16 · Власна · CC BY-SA 4.0 · Поліхромна дерев'яна скульптура святого Йосипа Обручника з маленьким Ісусом на фігурному бароковому постаменті. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 765. [Костел святого Флоріана (Шаргород) — скульптура святого Флоріана.jpg](https://commons.wikimedia.org/?curid=202216140) · Sashe.ph · 2026-10-24 15:23:53 · Власна · CC BY-SA 4.0 · Поліхромна дерев'яна скульптура покровителя храму і міста — святого мученика Флоріана в образі римського легіонера, який гасить палаючий дім. Костьол,…
- 766. [Костел святого Флоріана (Шаргород) — стінопис бічної стіни пресбітерію.jpg](https://commons.wikimedia.org/?curid=202215710) · Sashe.ph · 2026-10-24 15:10:01 · Власна · CC BY-SA 4.0 · Настінний живопис та дерев'яні панелі на бічній стіні пресбітерію над входом до захристії. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 767. [Костел святого Флоріана (Шаргород) — статуя Найсвятішого Серця Ісуса.jpg](https://commons.wikimedia.org/?curid=202215718) · Sashe.ph · 2026-10-24 15:07:40 · Власна · CC BY-SA 4.0 · Поліхромна скульптура Найсвятішого Серця Ісуса Христа біля сходів до пресбітерію. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 768. [Костел святого Флоріана (Шаргород) — сходи пресбітерію та стінопис Таємна вечеря.jpg](https://commons.wikimedia.org/?curid=202215715) · Sashe.ph · 2026-10-24 15:05:44 · Власна · CC BY-SA 4.0 · Сходи до вівтарної частини пресбітерію на тлі настінного розпису апостолів на Таємній вечері. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 769. [Костел святого Флоріана (Шаргород) — тондо Святої Трійці у вінці вівтаря.jpg](https://commons.wikimedia.org/?curid=202215520) · Sashe.ph · 2026-10-24 16:28:33 · Власна · CC BY-SA 4.0 · Овальний образ Пресвятої Трійці (тондо) у завершенні (аттику) бічного вівтаря. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 770. [Костел святого Флоріана (Шаргород) — хори, орган та склепіння нави.jpg](https://commons.wikimedia.org/?curid=202216343) · Sashe.ph · 2026-10-24 15:38:43 · Власна · CC BY-SA 4.0 · Музичні хори з органом на тлі розписаного рослинним орнаментом циліндричного склепіння. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 771. [Костел святого Флоріана (Шаргород) — центральна нава та вівтарний простір 02.jpg](https://commons.wikimedia.org/?curid=202215871) · Sashe.ph · 2026-10-24 15:13:52 · Власна · CC BY-SA 4.0 · Перспективний вид на пресбітерій із настінним розписом «Таємна вечеря», розп'яттям у ніші та склепінням. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 772. [Костел святого Флоріана (Шаргород) — центральна нава та вівтарний простір.jpg](https://commons.wikimedia.org/?curid=202215869) · Sashe.ph · 2026-10-24 15:12:59 · Власна · CC BY-SA 4.0 · Перспективний вид на пресбітерій із настінним розписом «Таємна вечеря», розп'яттям у ніші та склепінням. Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 773. [Костел святого Флоріана (Шаргород) — ювілейна композиція Transitus святого Франциска 01.jpg](https://commons.wikimedia.org/?curid=202215713) · Sashe.ph · 2026-10-24 15:03:42 · Власна · CC BY-SA 4.0 · Скульптура святого Франциска Ассізького до 800-річчя його відходу у вічність (Transitus 1226–2026) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 774. [Костел святого Флоріана (Шаргород) — ювілейна композиція Transitus святого Франциска 02.jpg](https://commons.wikimedia.org/?curid=202215714) · Sashe.ph · 2026-10-24 15:04:18 · Власна · CC BY-SA 4.0 · Скульптура святого Франциска Ассізького до 800-річчя його відходу у вічність (Transitus 1226–2026) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 775. [Костел Святого Флоріана - Фігура Богородиця Непорочно зачата 01.jpg](https://commons.wikimedia.org/?curid=202014821) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костел Святого Флоріана - Фігура Богородиця Непорочно зачата Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 776. [Костел Святого Флоріана - Фігура Свята Єлизавета.jpg](https://commons.wikimedia.org/?curid=202014828) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костел Святого Флоріана - Фігура Свята Єлизавета Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 777. [Костел Святого Флоріана 01.jpg](https://commons.wikimedia.org/?curid=202003981) · Sashe.ph · 2025-12-30 12:07:28 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 778. [Костел Святого Флоріана 02.jpg](https://commons.wikimedia.org/?curid=202003983) · Sashe.ph · 2025-09-26 13:34:57 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 779. [Костел Святого Флоріана 03.jpg](https://commons.wikimedia.org/?curid=202004387) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 780. [Костел Святого Флоріана 04.jpg](https://commons.wikimedia.org/?curid=202004388) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 781. [Костел Святого Флоріана 05.jpg](https://commons.wikimedia.org/?curid=202004391) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 782. [Костел Святого Флоріана 09.jpg](https://commons.wikimedia.org/?curid=202004396) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 783. [Костел Святого Флоріана 10.jpg](https://commons.wikimedia.org/?curid=202004398) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 784. [Костел Святого Флоріана 11.jpg](https://commons.wikimedia.org/?curid=202004397) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 785. [Костел Святого Флоріана 12.jpg](https://commons.wikimedia.org/?curid=202004399) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 786. [Костел Святого Флоріана 13.jpg](https://commons.wikimedia.org/?curid=202004401) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 787. [Костел Святого Флоріана 14.jpg](https://commons.wikimedia.org/?curid=202174588) · Sashe.ph · 2026-03-27 13:57:54 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 788. [Костел Святого Флоріана 15.jpg](https://commons.wikimedia.org/?curid=202174587) · Sashe.ph · 2026-05-29 13:42:52 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 789. [Костел Святого Флоріана Шарого (ШАРГОРОД).jpg](https://commons.wikimedia.org/?curid=138416081) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 790. [Костел Святого Флоріана Шарого.jpg](https://commons.wikimedia.org/?curid=138415914) · Inna Komarovska · 2018-01-20 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 791. [Костел Святого Флоріана, з тильного боку.jpg](https://commons.wikimedia.org/?curid=202004395) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 792. [Костел Святого Флоріана, розп'яття в ніші на тильній частині фасаду.jpg](https://commons.wikimedia.org/?curid=202004394) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 793. [Костел фасад.jpg](https://commons.wikimedia.org/?curid=110525936) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 794. [Костьол Св.Флоріана Шарого P1530955.jpg](https://commons.wikimedia.org/?curid=73128081) · Posterrr · 2018-09-19 17:36:17 · Власна · CC BY-SA 4.0 · Костьол Св.Флоріана Шарого, Шаргород, вул. Леніна,216
- 795. [Костьол Св.Флоріана Шарого. Шаргород (11).jpg](https://commons.wikimedia.org/?curid=51411274) · Neovitaha777 · 2016-07-23 12:51:02 · Власна · CC BY-SA 4.0 · Костьол Св.Флоріана Шарого, Шаргород, вул. Леніна,216
- 796. [Костьол Святого Флоріана Шарого P1530501.jpg](https://commons.wikimedia.org/?curid=82730188) · Posterrr · 2018-09-19 13:53:16 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 797. [Костьол Святого Флоріана Шарого P1530507.jpg](https://commons.wikimedia.org/?curid=138732555) · Posterrr · 2018-09-19 13:54:40 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 798. [Костьол Святого Флоріана Шарого.jpg](https://commons.wikimedia.org/?curid=176445151) · Oleksandr Malyon · 2025-08-09 13:41:29 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 799. [Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) 01.jpg](https://commons.wikimedia.org/?curid=202213614) · Sashe.ph · 2026-10-24 15:32:30 · Власна · CC BY-SA 4.0 · Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 800. [Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) 02.jpg](https://commons.wikimedia.org/?curid=202213613) · Sashe.ph · 2026-10-24 15:33:00 · Власна · CC BY-SA 4.0 · Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 801. [Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) 03.jpg](https://commons.wikimedia.org/?curid=202213615) · Sashe.ph · 2026-10-24 15:33:33 · Власна · CC BY-SA 4.0 · Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 802. [Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) 04.jpg](https://commons.wikimedia.org/?curid=202213617) · Sashe.ph · 2026-10-24 15:34:31 · Власна · CC BY-SA 4.0 · Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 803. [Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) 05.jpg](https://commons.wikimedia.org/?curid=202213619) · Sashe.ph · 2026-10-24 15:41:45 · Власна · CC BY-SA 4.0 · Кропильниця для освяченої води (костел Св. Флоріана, Шаргород) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 804. [Надпис на вхідній брамі до костелу.jpg](https://commons.wikimedia.org/?curid=110525962) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 805. [Напис Стояння Хресної дороги (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213821) · Sashe.ph · 2026-10-24 16:29:35 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 806. [Нова будівля монастиря при костелі Святого Флоріана.jpg](https://commons.wikimedia.org/?curid=202340267) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Нова будівля монастиря при костелі Святого Флоріана. Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 807. [Прапор на брамі.jpg](https://commons.wikimedia.org/?curid=110525975) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 808. [Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород 01.jpg](https://commons.wikimedia.org/?curid=202213982) · Sashe.ph · 2026-10-24 15:48:28 · Власна · CC BY-SA 4.0 · Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 809. [Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород 02.jpg](https://commons.wikimedia.org/?curid=202213980) · Sashe.ph · 2026-10-24 15:49:04 · Власна · CC BY-SA 4.0 · Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 810. [Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород 03.jpg](https://commons.wikimedia.org/?curid=202213981) · Sashe.ph · 2026-10-24 15:50:19 · Власна · CC BY-SA 4.0 · Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 811. [Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород 04.jpg](https://commons.wikimedia.org/?curid=202213983) · Sashe.ph · 2026-10-24 15:47:59 · Власна · CC BY-SA 4.0 · Різьблена вівтарна огорожа (балюстрада), костел Св. Флоріана, Шаргород Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 812. [Стояння Хресної дороги 1 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213824) · Sashe.ph · 2026-10-24 16:17:54 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 813. [Стояння Хресної дороги 10 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213840) · Sashe.ph · 2026-10-24 16:26:43 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 814. [Стояння Хресної дороги 11 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213820) · Sashe.ph · 2026-10-24 16:27:24 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 815. [Стояння Хресної дороги 12 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213819) · Sashe.ph · 2026-10-24 16:14:17 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 816. [Стояння Хресної дороги 13 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213822) · Sashe.ph · 2026-10-24 16:15:07 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 817. [Стояння Хресної дороги 14 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213823) · Sashe.ph · 2026-10-24 16:16:08 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 818. [Стояння Хресної дороги 2 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213825) · Sashe.ph · 2026-10-24 16:18:48 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 819. [Стояння Хресної дороги 3 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213826) · Sashe.ph · 2026-10-24 16:19:43 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 820. [Стояння Хресної дороги 4 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213829) · Sashe.ph · 2026-10-24 16:20:35 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 821. [Стояння Хресної дороги 5 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213830) · Sashe.ph · 2026-10-24 16:21:30 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 822. [Стояння Хресної дороги 6 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213831) · Sashe.ph · 2026-10-24 16:22:30 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 823. [Стояння Хресної дороги 7 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213833) · Sashe.ph · 2026-10-24 16:23:16 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 824. [Стояння Хресної дороги 8 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213835) · Sashe.ph · 2026-10-24 16:25:13 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 825. [Стояння Хресної дороги 9 (костел Св. Флоріана).jpg](https://commons.wikimedia.org/?curid=202213836) · Sashe.ph · 2026-10-24 16:24:21 · Власна · CC BY-SA 4.0 · Стояння Хресної дороги (костел Св. Флоріана) Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 826. [Фігура Ісуса Христа, вмонтована в вхідну браму.jpg](https://commons.wikimedia.org/?curid=110525963) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 827. [Фігура Матір Божої на території костелу св. Флоріана.jpg](https://commons.wikimedia.org/?curid=110525951) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 828. [Фасад костелу крізь ковані елементи брами.jpg](https://commons.wikimedia.org/?curid=202004389) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0 · Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 829. [Фонтан св. Флоріана на території костелу.jpg](https://commons.wikimedia.org/?curid=110525958) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 830. [Фонтан св. Флоріана.jpg](https://commons.wikimedia.org/?curid=110525956) · Іван Фурман · 2021-09-28 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 831. [Фото позаду.jpg](https://commons.wikimedia.org/?curid=153466128) · Secret ua · 2024-06-08 18:37:14 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 832. [Хрест зі знаряддями Страстей Господніх в костелі Святого Флоріана 01.jpg](https://commons.wikimedia.org/?curid=202213558) · Sashe.ph · 2026-10-24 15:16:04 · Власна · CC BY-SA 4.0 · Хрест зі знаряддями Страстей Господніх в костелі Святого Флоріана Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 833. [Хрест зі знаряддями Страстей Господніх в костелі Святого Флоріана 02.jpg](https://commons.wikimedia.org/?curid=202213557) · Sashe.ph · 2026-10-24 15:17:02 · Власна · CC BY-SA 4.0 · Хрест зі знаряддями Страстей Господніх в костелі Святого Флоріана Костьол, Шаргород, вул. Героїв Майдану (Леніна), 216
- 834. [Шаргород P1530524 Костьол Святого Флоріана Шарого.jpg](https://commons.wikimedia.org/?curid=94202304) · Posterrr · 2018-09-19 13:57:36 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 835. [Шаргород P1530536 Комплекс костелу Святого Флоріана Шарого.jpg](https://commons.wikimedia.org/?curid=94201904) · Posterrr · 2018-09-19 14:01:39 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 836. [Шаргород костел DSC00095 01.jpg](https://commons.wikimedia.org/?curid=110557800) · Михайло Потупчик · 2017-05-23 13:38:52 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 837. [Шаргород костел DSC00095 02.jpg](https://commons.wikimedia.org/?curid=110557798) · Михайло Потупчик · 2017-05-23 13:39:14 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 838. [Шаргород костел DSC00095 03.jpg](https://commons.wikimedia.org/?curid=110557799) · Михайло Потупчик · 2017-05-23 13:39:15 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 839. [Шаргород костел DSC00095 04.jpg](https://commons.wikimedia.org/?curid=110557802) · Михайло Потупчик · 2017-05-23 13:39:30 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 840. [Шаргород костел DSC00095 05.jpg](https://commons.wikimedia.org/?curid=110557805) · Михайло Потупчик · 2017-05-23 13:39:32 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 841. [Шаргород костел DSC00095 06.jpg](https://commons.wikimedia.org/?curid=110557808) · Михайло Потупчик · 2017-05-23 13:39:43 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 842. [Шаргород костел DSC00095 07.jpg](https://commons.wikimedia.org/?curid=110557810) · Михайло Потупчик · 2017-05-23 13:39:49 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 843. [Шаргород костел DSC00095 08.jpg](https://commons.wikimedia.org/?curid=110557811) · Михайло Потупчик · 2017-05-23 13:39:50 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 844. [Шаргород костел DSC00095 09.jpg](https://commons.wikimedia.org/?curid=110557815) · Михайло Потупчик · 2017-05-23 13:39:52 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 845. [Шаргород костел DSC00095 10.jpg](https://commons.wikimedia.org/?curid=110557817) · Михайло Потупчик · 2017-05-23 13:40:14 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 846. [Шаргород костел DSC00095 11.jpg](https://commons.wikimedia.org/?curid=110557818) · Михайло Потупчик · 2017-05-23 13:41:58 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 847. [Шаргород костел DSC00095 12.jpg](https://commons.wikimedia.org/?curid=110557819) · Михайло Потупчик · 2017-05-23 13:42:01 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 848. [Шаргород костел DSC00095 13.jpg](https://commons.wikimedia.org/?curid=110557821) · Михайло Потупчик · 2017-05-23 13:42:04 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 849. [Шаргород костел DSC00095 14.jpg](https://commons.wikimedia.org/?curid=110557824) · Михайло Потупчик · 2017-05-23 13:42:35 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 850. [Шаргород костел DSC00095 15.jpg](https://commons.wikimedia.org/?curid=110557829) · Михайло Потупчик · 2017-05-23 13:44:52 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 851. [Шаргород костел.jpg](https://commons.wikimedia.org/?curid=81809090) · Сергій Венцеславський · 2018-08-26 13:11:19 · Власна · CC BY-SA 4.0 · Комплекс костелу Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 852. [Шаргород. Костьол Святого Флоріана Шарого P1530519.jpg](https://commons.wikimedia.org/?curid=123632243) · Posterrr · 2018-09-19 13:56:27 · Власна · CC BY-SA 4.0 · Костьол Святого Флоріана Шарого, Шаргород, вул. Героїв Майдану (Леніна), 216
- 853. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (декоративна монограма Марії) 02.jpg](https://commons.wikimedia.org/?curid=202008569) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 854. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (декоративна монограма Марії) 03.jpg](https://commons.wikimedia.org/?curid=202008573) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 855. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (декоративна монограма Марії).jpg](https://commons.wikimedia.org/?curid=202008571) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 856. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Михаїла) 01.jpg](https://commons.wikimedia.org/?curid=202008590) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 857. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Михаїла) 02.jpg](https://commons.wikimedia.org/?curid=202008588) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 858. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Михаїла) 03.jpg](https://commons.wikimedia.org/?curid=202008544) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 859. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Рафаїла) 02.jpg](https://commons.wikimedia.org/?curid=202008552) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 860. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Рафаїла) 03.jpg](https://commons.wikimedia.org/?curid=202008560) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 861. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Рафаїла) 04.jpg](https://commons.wikimedia.org/?curid=202008567) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 862. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Рафаїла) 05.jpg](https://commons.wikimedia.org/?curid=202008589) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 863. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Рафаїла) 06.jpg](https://commons.wikimedia.org/?curid=202008601) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 864. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів (скульптура Архангела Рафаїла).jpg](https://commons.wikimedia.org/?curid=202008555) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 865. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів 01.jpg](https://commons.wikimedia.org/?curid=202008554) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 866. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів 02.jpg](https://commons.wikimedia.org/?curid=202174719) · Sashe.ph · 2026-05-29 13:26:40 · Власна · CC BY-SA 4.0
- 867. [Шаргородська Кальварія (Хресна дорога) - Міст Ангелів.jpg](https://commons.wikimedia.org/?curid=202008575) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 868. [Шаргородська Кальварія (Хресна дорога) 14 КАПЛИЦЯ – Каплиця Господнього Гробу 01.jpg](https://commons.wikimedia.org/?curid=202014600) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 869. [Шаргородська Кальварія (Хресна дорога) 14 КАПЛИЦЯ – Каплиця Господнього Гробу 02.jpg](https://commons.wikimedia.org/?curid=202014611) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 870. [Шаргородська Кальварія (Хресна дорога) 14 КАПЛИЦЯ – Каплиця Господнього Гробу 03.jpg](https://commons.wikimedia.org/?curid=202014610) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 871. [Шаргородська Кальварія (Хресна дорога) 14 КАПЛИЦЯ – Каплиця Господнього Гробу 04.jpg](https://commons.wikimedia.org/?curid=202014608) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 872. [Шаргородська Кальварія (Хресна дорога) 14 КАПЛИЦЯ – Каплиця Господнього Гробу 05.jpg](https://commons.wikimedia.org/?curid=202174491) · Sashe.ph · 2025-09-26 15:11:02 · Власна · CC BY-SA 4.0
- 873. [Шаргородська Кальварія (Хресна дорога) 14 КАПЛИЦЯ – Каплиця Господнього Гробу 06.jpg](https://commons.wikimedia.org/?curid=202174489) · Sashe.ph · 2025-12-30 13:52:09 · Власна · CC BY-SA 4.0
- 874. [Шаргородська Кальварія (Хресна дорога) 14 КАПЛИЦЯ – Каплиця Господнього Гробу 07.jpg](https://commons.wikimedia.org/?curid=202174488) · Sashe.ph · 2024-03-22 16:10:37 · Власна · CC BY-SA 4.0
- 875. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 01.jpg](https://commons.wikimedia.org/?curid=202005311) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 876. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 02.jpg](https://commons.wikimedia.org/?curid=202005310) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 877. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 03.jpg](https://commons.wikimedia.org/?curid=202005313) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 878. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 04.jpg](https://commons.wikimedia.org/?curid=202005317) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 879. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 05.jpg](https://commons.wikimedia.org/?curid=202005325) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 880. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 06.jpg](https://commons.wikimedia.org/?curid=202005591) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 881. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 07.jpg](https://commons.wikimedia.org/?curid=202006155) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 882. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 08.jpg](https://commons.wikimedia.org/?curid=202005592) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 883. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 09.jpg](https://commons.wikimedia.org/?curid=202005594) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 884. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 10.jpg](https://commons.wikimedia.org/?curid=202174567) · Sashe.ph · 2025-05-30 14:27:59 · Власна · CC BY-SA 4.0
- 885. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть 11.jpg](https://commons.wikimedia.org/?curid=202174566) · Sashe.ph · 2025-09-26 13:35:38 · Власна · CC BY-SA 4.0
- 886. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; Агнець Божий та Нерукотворний Спас на брамі.jpg](https://commons.wikimedia.org/?curid=202005303) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 887. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; брама 02.jpg](https://commons.wikimedia.org/?curid=202005304) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 888. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; брама 03.jpg](https://commons.wikimedia.org/?curid=202005596) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 889. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; брама.jpg](https://commons.wikimedia.org/?curid=202005298) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 890. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; купол 02.jpg](https://commons.wikimedia.org/?curid=202005330) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 891. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; купол.jpg](https://commons.wikimedia.org/?curid=202005319) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 892. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; статуя Ісуса Христа 01.jpg](https://commons.wikimedia.org/?curid=202005307) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 893. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; статуя Ісуса Христа 02.jpg](https://commons.wikimedia.org/?curid=202005316) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 894. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; статуя Ісуса Христа 03.jpg](https://commons.wikimedia.org/?curid=202005318) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 895. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; статуя Ісуса Христа 04.jpg](https://commons.wikimedia.org/?curid=202005320) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 896. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; статуя Ісуса Христа 05.jpg](https://commons.wikimedia.org/?curid=202005322) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 897. [Шаргородська Кальварія (Хресна дорога) I стояння - Ісуса засуджують на смерть; статуя Ісуса Христа 06.jpg](https://commons.wikimedia.org/?curid=202005324) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 898. [Шаргородська Кальварія (Хресна дорога) II стояння - Ісус бере на Себе хрест 01.jpg](https://commons.wikimedia.org/?curid=202006892) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 899. [Шаргородська Кальварія (Хресна дорога) II стояння - Ісус бере на Себе хрест 02.jpg](https://commons.wikimedia.org/?curid=202006893) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 900. [Шаргородська Кальварія (Хресна дорога) II стояння - Ісус бере на Себе хрест 03.jpg](https://commons.wikimedia.org/?curid=202006894) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 901. [Шаргородська Кальварія (Хресна дорога) II стояння - Ісус бере на Себе хрест 04.jpg](https://commons.wikimedia.org/?curid=202006895) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 902. [Шаргородська Кальварія (Хресна дорога) II стояння - Ісус бере на Себе хрест 05.jpg](https://commons.wikimedia.org/?curid=202006900) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 903. [Шаргородська Кальварія (Хресна дорога) II стояння - Ісус бере на Себе хрест 06.jpg](https://commons.wikimedia.org/?curid=202006898) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 904. [Шаргородська Кальварія (Хресна дорога) II стояння - Ісус бере на Себе хрест 07.jpg](https://commons.wikimedia.org/?curid=202174723) · Sashe.ph · 2025-05-30 14:34:13 · Власна · CC BY-SA 4.0
- 905. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом (купол).jpg](https://commons.wikimedia.org/?curid=202007206) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 906. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 01.jpg](https://commons.wikimedia.org/?curid=202007169) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 907. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 02.jpg](https://commons.wikimedia.org/?curid=202007172) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 908. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 03.jpg](https://commons.wikimedia.org/?curid=202007173) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 909. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 04.jpg](https://commons.wikimedia.org/?curid=202007174) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 910. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 05.jpg](https://commons.wikimedia.org/?curid=202007180) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 911. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 06.jpg](https://commons.wikimedia.org/?curid=202007179) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 912. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 07.jpg](https://commons.wikimedia.org/?curid=202007182) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 913. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 08.jpg](https://commons.wikimedia.org/?curid=202007190) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 914. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 09.jpg](https://commons.wikimedia.org/?curid=202007193) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 915. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 10.jpg](https://commons.wikimedia.org/?curid=202007192) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 916. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 11.jpg](https://commons.wikimedia.org/?curid=202007207) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 917. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 12.jpg](https://commons.wikimedia.org/?curid=202007209) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 918. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 14.jpg](https://commons.wikimedia.org/?curid=202007216) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 919. [Шаргородська Кальварія (Хресна дорога) III стояння - Ісус падає перший раз під хрестом 15.jpg](https://commons.wikimedia.org/?curid=202174722) · Sashe.ph · 2025-05-30 14:42:17 · Власна · CC BY-SA 4.0
- 920. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 01.jpg](https://commons.wikimedia.org/?curid=202008539) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 921. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 02.jpg](https://commons.wikimedia.org/?curid=202008545) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 922. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 03.jpg](https://commons.wikimedia.org/?curid=202008546) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 923. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 04.jpg](https://commons.wikimedia.org/?curid=202008577) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 924. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 05.jpg](https://commons.wikimedia.org/?curid=202008578) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 925. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 06.jpg](https://commons.wikimedia.org/?curid=202008603) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 926. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 07.jpg](https://commons.wikimedia.org/?curid=202008616) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 927. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір 08.jpg](https://commons.wikimedia.org/?curid=202174718) · Sashe.ph · 2025-12-30 12:48:11 · Власна · CC BY-SA 4.0
- 928. [Шаргородська Кальварія (Хресна дорога) IV стояння - Ісус зустрічає Свою Матір, Декоративна монограма на куполі.jpg](https://commons.wikimedia.org/?curid=202008599) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 929. [Шаргородська Кальварія (Хресна дорога) IX стояння - Ісус падає третій раз під хрестом 01.jpg](https://commons.wikimedia.org/?curid=202012401) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 930. [Шаргородська Кальварія (Хресна дорога) IX стояння - Ісус падає третій раз під хрестом 02.jpg](https://commons.wikimedia.org/?curid=202012414) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 931. [Шаргородська Кальварія (Хресна дорога) IX стояння - Ісус падає третій раз під хрестом 03.jpg](https://commons.wikimedia.org/?curid=202012408) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 932. [Шаргородська Кальварія (Хресна дорога) IX стояння - Ісус падає третій раз під хрестом 04.jpg](https://commons.wikimedia.org/?curid=202012411) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 933. [Шаргородська Кальварія (Хресна дорога) IX стояння - Ісус падає третій раз під хрестом 05.jpg](https://commons.wikimedia.org/?curid=202174717) · Sashe.ph · 2025-12-30 13:18:50 · Власна · CC BY-SA 4.0
- 934. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест (хрест на каплиці).jpg](https://commons.wikimedia.org/?curid=202009043) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 935. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 01.jpg](https://commons.wikimedia.org/?curid=202009035) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 936. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 02.jpg](https://commons.wikimedia.org/?curid=202009039) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 937. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 03.jpg](https://commons.wikimedia.org/?curid=202009040) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 938. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 04.jpg](https://commons.wikimedia.org/?curid=202009046) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 939. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 05.jpg](https://commons.wikimedia.org/?curid=202009045) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 940. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 07.jpg](https://commons.wikimedia.org/?curid=202009049) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 941. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 08.jpg](https://commons.wikimedia.org/?curid=202009050) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 942. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 09.jpg](https://commons.wikimedia.org/?curid=202009052) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 943. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринеєць допомагає Ісусові нести хрест 11.jpg](https://commons.wikimedia.org/?curid=202009054) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 944. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринець разом Ісусові нести хрест 11.jpg](https://commons.wikimedia.org/?curid=202174309) · Sashe.ph · 2025-12-30 12:54:10 · Власна · CC BY-SA 4.0
- 945. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринець разом Ісусові нести хрест 12.jpg](https://commons.wikimedia.org/?curid=202174310) · Sashe.ph · 2025-12-30 12:57:09 · Власна · CC BY-SA 4.0
- 946. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринець разом Ісусові нести хрест 13.jpg](https://commons.wikimedia.org/?curid=202174308) · Sashe.ph · 2025-12-30 12:51:18 · Власна · CC BY-SA 4.0
- 947. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринець разом Ісусові нести хрест 14.jpg](https://commons.wikimedia.org/?curid=202174312) · Sashe.ph · 2025-12-30 12:52:52 · Власна · CC BY-SA 4.0
- 948. [Шаргородська Кальварія (Хресна дорога) V стояння - Симон Киринець разом Ісусові нести хрест 15.jpg](https://commons.wikimedia.org/?curid=202174311) · Sashe.ph · 2025-12-30 12:53:45 · Власна · CC BY-SA 4.0
- 949. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 01.jpg](https://commons.wikimedia.org/?curid=202009424) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 950. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 02.jpg](https://commons.wikimedia.org/?curid=202009428) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 951. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 03.jpg](https://commons.wikimedia.org/?curid=202009427) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 952. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 04.jpg](https://commons.wikimedia.org/?curid=202009429) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 953. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 05.jpg](https://commons.wikimedia.org/?curid=202009432) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 954. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 06.jpg](https://commons.wikimedia.org/?curid=202009434) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 955. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 07.jpg](https://commons.wikimedia.org/?curid=202009433) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 956. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 08.jpg](https://commons.wikimedia.org/?curid=202174530) · Sashe.ph · 2025-09-26 14:32:18 · Власна · CC BY-SA 4.0
- 957. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 09.jpg](https://commons.wikimedia.org/?curid=202174529) · Sashe.ph · 2025-09-26 14:34:36 · Власна · CC BY-SA 4.0
- 958. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 10.jpg](https://commons.wikimedia.org/?curid=202174532) · Sashe.ph · 2025-09-26 14:36:18 · Власна · CC BY-SA 4.0
- 959. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 11.jpg](https://commons.wikimedia.org/?curid=202174534) · Sashe.ph · 2025-09-26 14:40:27 · Власна · CC BY-SA 4.0
- 960. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 12.jpg](https://commons.wikimedia.org/?curid=202174533) · Sashe.ph · 2026-03-27 13:54:34 · Власна · CC BY-SA 4.0
- 961. [Шаргородська Кальварія (Хресна дорога) VI стояння - Вероніка витирає Ісусове обличчя 13.jpg](https://commons.wikimedia.org/?curid=202174535) · Sashe.ph · 2025-05-30 15:09:53 · Власна · CC BY-SA 4.0
- 962. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом (Вушко Голки).jpg](https://commons.wikimedia.org/?curid=202011209) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 963. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом (купол).jpg](https://commons.wikimedia.org/?curid=202011194) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 964. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом (фігура Святий Людвік) 02.jpg](https://commons.wikimedia.org/?curid=202011222) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 965. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом (фігура Святий Людвік).jpg](https://commons.wikimedia.org/?curid=202011219) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 966. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом (фігура Святий Флоріан) 02.jpg](https://commons.wikimedia.org/?curid=202011220) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 967. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом (фігура Святий Флоріан).jpg](https://commons.wikimedia.org/?curid=202011196) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 968. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 01.jpg](https://commons.wikimedia.org/?curid=202011170) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 969. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 02.jpg](https://commons.wikimedia.org/?curid=202011187) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 970. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 03.jpg](https://commons.wikimedia.org/?curid=202011185) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 971. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 04.jpg](https://commons.wikimedia.org/?curid=202011188) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 972. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 05.jpg](https://commons.wikimedia.org/?curid=202011193) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 973. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 08.jpg](https://commons.wikimedia.org/?curid=202011206) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 974. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 09.jpg](https://commons.wikimedia.org/?curid=202011207) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 975. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 12.jpg](https://commons.wikimedia.org/?curid=202011217) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 976. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 15.jpg](https://commons.wikimedia.org/?curid=202011224) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 977. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 16.jpg](https://commons.wikimedia.org/?curid=202011226) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 978. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 17.jpg](https://commons.wikimedia.org/?curid=202011225) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 979. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 18.jpg](https://commons.wikimedia.org/?curid=202174472) · Sashe.ph · 2025-09-26 14:39:33 · Власна · CC BY-SA 4.0
- 980. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 19.jpg](https://commons.wikimedia.org/?curid=202174471) · Sashe.ph · 2025-12-30 13:01:36 · Власна · CC BY-SA 4.0
- 981. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 20.jpg](https://commons.wikimedia.org/?curid=202174470) · Sashe.ph · 2025-12-30 13:03:15 · Власна · CC BY-SA 4.0
- 982. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 21.jpg](https://commons.wikimedia.org/?curid=202174474) · Sashe.ph · 2026-03-27 13:59:00 · Власна · CC BY-SA 4.0
- 983. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 22.jpg](https://commons.wikimedia.org/?curid=202174473) · Sashe.ph · 2024-03-22 15:28:02 · Власна · CC BY-SA 4.0
- 984. [Шаргородська Кальварія (Хресна дорога) VII стояння - Ісус падає другий раз під хрестом 23.jpg](https://commons.wikimedia.org/?curid=202174475) · Sashe.ph · 2025-05-30 15:19:13 · Власна · CC BY-SA 4.0
- 985. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок (мозаїчний образ Св.Єлизавети).jpg](https://commons.wikimedia.org/?curid=202011776) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 986. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 15.jpg](https://commons.wikimedia.org/?curid=202174421) · Sashe.ph · 2024-11-22 15:09:36 · Власна · CC BY-SA 4.0
- 987. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 16.jpg](https://commons.wikimedia.org/?curid=202174420) · Sashe.ph · 2024-11-22 15:20:46 · Власна · CC BY-SA 4.0
- 988. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 17.jpg](https://commons.wikimedia.org/?curid=202174419) · Sashe.ph · 2024-03-22 15:35:14 · Власна · CC BY-SA 4.0
- 989. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 18.jpg](https://commons.wikimedia.org/?curid=202174424) · Sashe.ph · 2025-05-30 15:27:07 · Власна · CC BY-SA 4.0
- 990. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 19.jpg](https://commons.wikimedia.org/?curid=202174423) · Sashe.ph · 2025-05-30 15:28:27 · Власна · CC BY-SA 4.0
- 991. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 20.jpg](https://commons.wikimedia.org/?curid=202174422) · Sashe.ph · 2025-09-26 14:42:44 · Власна · CC BY-SA 4.0
- 992. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 21.jpg](https://commons.wikimedia.org/?curid=202174426) · Sashe.ph · 2025-12-30 13:01:47 · Власна · CC BY-SA 4.0
- 993. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 22.jpg](https://commons.wikimedia.org/?curid=202174425) · Sashe.ph · 2025-12-30 13:11:20 · Власна · CC BY-SA 4.0
- 994. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок 23.jpg](https://commons.wikimedia.org/?curid=202174427) · Sashe.ph · 2026-05-29 14:07:56 · Власна · CC BY-SA 4.0
- 995. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. (мозаїчний образ Св. княгині Ольги).jpg](https://commons.wikimedia.org/?curid=202011785) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 996. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. (мозаїчний образ Св.Єлени).jpg](https://commons.wikimedia.org/?curid=202011777) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 997. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. 01.jpg](https://commons.wikimedia.org/?curid=202011750) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 998. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. 02.jpg](https://commons.wikimedia.org/?curid=202011752) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 999. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. 03.jpg](https://commons.wikimedia.org/?curid=202011755) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0
- 1000. [Шаргородська Кальварія (Хресна дорога) VIII стояння - Ісус утішає єрусалимських жінок. 04.jpg](https://commons.wikimedia.org/?curid=202011756) · Sashe.ph · 2025-05-14 · Власна · CC BY-SA 4.0

### Заблокований доступ / запит до людини

Пряма спроба завантажити оригінал № 150 дала HTTP 403. Перевірено назву, картку й координати.

Посилання з картки № 108 на Ягеллонську цифрову бібліотеку, id=633, не відповіло в межах 20 с. Оригінал карти залишається неперевіреним.

## Докази й відповідь

- **Шаргород.** [№ 68](https://commons.wikimedia.org/?curid=54492991) має підпис «Шаргород. Магазин или контора. 1956г.». Дату 13 лютого 2012 року картка відносить до завантаження на Panoramio (66702978), де 27 грудня 2016 року бот підтвердив CC BY 3.0. Атрибуція Serg Podshipnick стосується поширення світлини. Авторство кадру 1956 року, рік знімання й призначення будинку потребують звірки. У розділі про 1950-ті такого посилання немає. Схему району № 5 вже використано в статті району.
- **Джурин та Мурафа.** У [№ 81](https://commons.wikimedia.org/?curid=141468214) і [№ 108](https://commons.wikimedia.org/?curid=141468231) підписи відносять замки до карти 1863 року. Обидві картки називають автором Зигмунта Герстманна (Zygmunt Gerstmann). Обидва фрагменти підготував Євген Букет. В обох картках вказано той самий документ № 633. Місце визначено за назвами й категоріями. Потрібно звірити легенду оригіналу та зміст знака. Для Мурафи [№ 106](https://commons.wikimedia.org/?curid=20602820) прямо вказує на пам’ятник ксьондзу Антонію Хомицькому на цвинтарі. № 107 має близький підпис і варіант запису імені автора. Дата в картках не визначає часу встановлення пам’ятника.
- **Хоменки й Рекечинці.** [№ 85](https://commons.wikimedia.org/?curid=88649940) описано як фрагмент польської карти 1930 року. У проєкті вже є [аркуш WIG P54 S46](../sources/wig-p54-s46-szarogrod-1930.md), але картка S-lavrik не подає індексу. Тотожність аркуша лишається припущенням.
- **Деребчин.** У № 132–138 та сама дата 30 листопада 1899 року й позначка власної роботи. За такою серією без підтвердженої історії оригіналів датувати парк або фотографії 1899 роком ризиковано. № 139–143 мають датування 22 серпня 2020 року.

### Уточнення за редакціями

- У [першому описі № 68](https://commons.wikimedia.org/w/index.php?oldid=227655898) від 27 грудня 2016 року о 00:27:06 UTC уже був такий самий підпис із 1956 роком. Опис посилається на сторінку Panoramio і містить позначку перевірки ботом. Відомості про будинок походять із підпису, особа фотографа лишається невстановленою.
- [№ 150](https://commons.wikimedia.org/w/index.php?oldid=1185331983) має у назві «Льодівня в парку», у шаблоні пам’ятки 05-253-0209, координати 48.786625, 28.477099, опис «Садиба Баланових. Парк» на вул. Гагаріна в Рахнах-Лісових. Написання прізвища відрізняється від [відомостей про маєток Балашова 1912 року](../content/settlement/Rakhny-Lisovi.md#1912--панська-садиба). Ця картка засвідчує підпис автора до світлини. Вона не датує споруду.
- [№ 149](https://commons.wikimedia.org/w/index.php?oldid=923979704) має в назві Деребчинський парк, а в описі Рахнянський парк, номер 05-253-5010 і координати 48.788, 28.477. Вони близькі до № 150. У № 139 того самого автора є координати 48.767, 28.343. Назва файлу № 149 суперечить іншим полям картки.
- У `prop=globalusage` для № 68, 106, 139–143, 149–150 знайдено лише використання в українській Вікіпедії (№ 139, 143, 149). Використання на Вікіджерелах не виявлено. № 245 та 248 — той самий другий том ДАХмО-227-1-3635. [Попередня перевірка Вікіджерел](research-sharhorod-area-site-uk-wikisource.md#опрацьовані-документи) й [стаття рабинату](../content/registrar/Sharhorod-judaic.md) вже фіксують цю справу за 1839 рік. Діапазон 1838–1839 у назві тому охоплює різні містечка.
- Серед № 180–203 і 204–212 переважають фотографії спортивних заходів на стадіоні «Колос» і Дня української хустки з сайту громади. Для № 218–219 картки подають дати гербів, але самі малюнки не встановлюють дат ухвалення.

### Матеріали поселень

- № 295–300, фотографії Михайла Потупчика від 13 вересня 2018 року, містять один опис поселення черняхівської культури на північ від Андріївки. У [№ 295](https://commons.wikimedia.org/w/index.php?oldid=1108088987) вказано 05-253-0101 і 48.88634, 28.110897. № 296 подає 48.85715, 28.038302. [Каталог в Андріївці](../content/settlement/Andriivka.md#археологічні-памятки) розрізняє два поселення. Через розбіжність координат прив’язку серії до одного урочища не встановлено.
- У № 310–312 є підпис про садибу Потоцького. Відомості про [власників Деребчина](../content/settlement/Derebchyn.md) самі по собі не доводять, хто збудував конкретний об’єкт. У № 324–327 зафіксовано розташування Федорівського парку на вул. Радгоспній у підписах. [Стаття про Федорівку](../content/settlement/Fedorivka.md#xix-століття--парк) уже має відомості про вік парку.
- № 321 — наявна в [Джурині](../content/settlement/Dzhuryn.md) репродукція з видання Антонія Урбанського 1928 року. У полі авторства вказано невідомого автора й час до 1928 року. № 322 і 323 — [перша частина тієї ж справи ДАХмО](https://commons.wikimedia.org/w/index.php?oldid=1219463963). У картках [тому 2](https://commons.wikimedia.org/w/index.php?oldid=1219463972) і тому 1 вказано Подільське губернське правління та сканування архівом 2018 року. Шифр уже стоїть у статтях [Джурина](../content/registrar/Dzhuryn-judaic.md), [Старої](../content/registrar/Stara-Murafa-judaic.md) та [Нової Мурафи](../content/registrar/Nova-Murafa-judaic.md). Без звірки аркушів немає підстав розподіляти містечка за томами.
- У [№ 328](https://commons.wikimedia.org/w/index.php?oldid=1310604353) назва файла відносить жіноче поховання до Заячівки. В описі могильника є назва Клекотини й код 05-253-0117. Це відповідає [локалізації могильника](../content/settlement/Klekotyna.md). Зображення від 14 травня 2016 року не ідентифікує номера конкретного поховання. У `globalusage` № 245, 295–300, 310–312, 322 і 328 не виявлено використання на Вікіджерелах.

### Пам’ятки й описи світлин

- [№ 362](https://commons.wikimedia.org/?curid=49604538), світлина 18 червня 2016 року з підписом про пам’ятник Михайлові Коцюбинському в Лопатинцях, дає інший вид місцевих матеріалів, ніж [спогади та листування](../content/settlement/Lopatyntsi.md). Автор зазначив власну роботу, CC0. Дата знімання не визначає дня відкриття пам’ятника.
- У Лозовій описи № 365–449 відносять знімки до Покровської церкви, № 451–458 — до Миколаївської. У № 420, 456 вказано вулицю Миру й у дужках Леніна. № 412 та 458 мають у назвах дати споруд. [Відомості про датування Миколаївської церкви](../content/registrar/Lozova-orthodox-Nicholas.md#датування-храму) вже містять розбіжності між джерелами. Назва файла не розв’язує питання.
- У Мурафі № 464–497 позначені як матеріали домініканського монастиря. У № 471–473 Redactor01 подає власну роботу й січень 2017 року. У № 472 є атрибуція Наполеону Орді, а в № 471 є лише слово Klosy в назві файла. У картках не наведено ані музейного шифру, ані номера журналу й сторінки. Тому датування оригіналів і статус відтворення непевні. № 473 підписано як орган. [Документи про замовлення органа](../content/registrar/Murafa-catholic.md#18811882--новий-орган-і-пошуки-органіста) не ідентифікують інструмента на цій світлині. № 505–507 стосуються особи Йоахима Кароля Потоцького, у назвах немає місця виконання портретів.

### Серії археологічних фотографій

- У [Носиківці](../content/settlement/Nosykivka.md#археологічні-памятки) № 508–509 віднесено до східної околиці, № 510–514 — до південної. Два місця поселень уже відомі за каталогом Бориса Магомедова. У [Пасинках](../content/settlement/Pasynky.md#археологічні-памятки) картки двох черняхівських серій № 516–517 та № 518–524 однаково подають південний захід. Натомість у каталозі захід і південний захід розрізнено. Однаковий підпис не дозволяє впевнено встановити, яка саме серія стосується урочища Кут.
- У Пасинках шість файлів № 525–530 Михайла Потупчика від 13 вересня 2018 року містять окремий підпис про поселення трипільської культури. [№ 525](https://commons.wikimedia.org/w/index.php?oldid=696049010) має шаблон `Monument Ukraine` 05-253-0130. [№ 526](https://commons.wikimedia.org/w/index.php?oldid=696049017) і [№ 530](https://commons.wikimedia.org/w/index.php?oldid=696049039) дають той самий код. Картки походять від одного автора й не містять археологічного звіту. У місцевій статті досі описано тільки пам’ятки черняхівської культури. Для віднесення додаткового поселення до конкретної доби варто звірити паспорт пам’ятки 05-253-0130 або звіт польової експедиції.
- Під час перевірки `globalusage` знайдено використання № 321 і № 324 на українських Вікіджерелах, на сторінках Джурина та Федорівки Жмеринського району відповідно. Це повторне використання тих самих файлів.

### Датовані описи будівель

- [№ 410](https://commons.wikimedia.org/w/index.php?oldid=1166081647) має точний опис ракурсу Покровської церкви Лозової з південного заходу. Автор — Микола Жарких, дата 9 липня 1996 року. Картка посилається на фотогалерею самого автора й має позначку PD-self після перенесення з української Вікіпедії.
- № 544 та 546 у назвах вказують відповідно будинок варти й родинну каплицю-усипальню в садибі Рахнів-Лісових. Серія 22 серпня 2020 року має ту саму проблему з передачею прізвища, що й № 150. У серії № 547–553 указано 29 березня 2008 року.
- У № 563, 565 світлини Слободи-Шаргородської датовано 28 червня 2014 року. У назвах є згадка прибудованої дзвіниці. [Опис парафії](../content/registrar/Sloboda-Sharhorodska-orthodox-Marymas.md) уже має свідчення про прибудову дзвіниці 1877 року. Назва світлини не дає дати цієї роботи.

### Міська забудова і храмові колекції

- [№ 362](https://commons.wikimedia.org/w/index.php?oldid=1285228609) прямо вказує Лопатинці колишнього Шаргородського району. Те саме фото за `globalusage` використано й на сторінці однойменного села Тульчинського району. Це застереження щодо локалізації. Для [№ 410](https://commons.wikimedia.org/w/index.php?oldid=1166081647) у картці є пряма вказівка на Лозову Шаргородського району й Покровську церкву. [№ 456](https://commons.wikimedia.org/w/index.php?oldid=1286121221) відносить Миколаївську церкву до тієї ж Лозової під кодом 05-253-0197. [№ 473](https://commons.wikimedia.org/w/index.php?oldid=1232983404) подає лише загальну згадку про орган у Мурафі.
- № 604–618 у картках пов’язано із замковим будинком на Героїв Майдану, 178. № 619–629 віднесено до заїзду на Свято-Миколаївській, 33. Заїзд уже є в переліку світлин у [Шаргороді](../content/settlement/Sharhorod.md). Повторні ракурси не дають окремих дат спорудження.
- № 630–633 містять опис заїзду на Карла Маркса, 33, хоча категорія відповідає будинку № 70. У № 636 вказано інший номер 05-253-0185. № 634–635 і 637–649 віднесено до адреси Свято-Миколаївська, 70 (попередня назва вулиці — Карла Маркса). У № 635 і [№ 646](https://commons.wikimedia.org/w/index.php?oldid=1302328505) збігається номер 05-253-0188. У № 646 сам фотограф пов’язує одну з веранд із юдейським обрядом. У [№ 647](https://commons.wikimedia.org/w/index.php?oldid=1302328526) описано дерев’яну галерею на стовпах і високий мурований цоколь. Це підписи до двох ракурсів Sashe.ph від 1 лютого 2026 року. Назва «будинок тітки Клари» є і в № 648–649 Posterrr за 2018 рік. Ім’я власниці та ритуальне використання веранди за самими підписами встановити не вдалося.
- [№ 650](https://commons.wikimedia.org/w/index.php?oldid=973521072) містить код 05-253-0003 й опис братської могили та пам’ятника 155 односельцям. Категорія про загиблих в Афганістані не відповідає цьому опису. Відомості про [шаргородський пам’ятник учасникам війни в Афганістані](research-sharhorod-area-site-wikilovesmonuments.md#докази-й-відповідь) треба звіряти з № 651–662.
- У [№ 674](https://commons.wikimedia.org/w/index.php?oldid=955126562) і [№ 675](https://commons.wikimedia.org/w/index.php?oldid=829491735) Redactor01 називає план і вид костелу Святого Флоріана. Підпис другого згадує Наполеона Орду. Походження плану й оригінал рисунка не вказано. [№ 699](https://commons.wikimedia.org/w/index.php?oldid=1286454591) — фотографія Петра Власенка за жовтень 2005 року. В історії перенесення з української Вікіпедії від 23 червня 2012 року згадано опис архітектури. У картці не розкрито, звідки походять наведені там дати розписів і реставрації.
- У [№ 737](https://commons.wikimedia.org/w/index.php?oldid=1291640089) Sashe.ph описує пам’ятну дошку о. Максиміліану Туровському та парафіянам, у [№ 754](https://commons.wikimedia.org/w/index.php?oldid=1311635397) — релікварій Марти Вєцької. Обидві картки датують знімання 24 жовтня 2026 року. Текст дошки залишається незвіреним, картка релікварію не містить акта автентифікації.
- № 853–1000, 148 файлів Sashe.ph за 2024–2026 роки, мають у назвах Міст Ангелів і стояння I–IX Хресної дороги. У [місцевій статті](../content/registrar/Sharhorod-catholic.md#2024--всеукраїнська-кальварія-й-копія-туринської-плащаниці) вже описано 14 стоянь. Кілька ракурсів однієї каплиці не збільшують кількості стоянь. Межа № 1000 проходить усередині серії VIII стояння.

Для № 362, 410, 456, 473, 508, 510, 525, 530, 544, 546, 563, 565, 576, 594, 597, 604, 612, 614, 628, 635, 636, 646–650, 651, 657, 674, 675, 681, 688, 696, 699, 737, 746, 754, 804, 853, 857, 877 і 1000 у полі `globalusage` не виявлено посилань з українських Вікіджерел. Поле показує використання файлів іншими проєктами Wikimedia. Звичайні зовнішні гіперпосилання й незалежні копії до цієї перевірки не входять.

### Редакційні рішення для першої тисячі

Для відкриття світлин додано активні посилання на картки файлів. Дата й локалізація за описом автора потребують окремої перевірки для історичних висновків. Зокрема, у Шаргороді № 68 дату й обидва варіанти використання будинку наведено за підписом. У Мурафі № 106 допомагає знайти пам’ятник на цвинтарі. У Рахнах-Лісових № 150, 166, 544 і 546 дозволяють зіставити різні частини парку без висновку про власника садиби.

- Для статей про поселення використано № 410 і 456 у Лозовій, № 508 і 510 у Носиківці, № 525 і 530 у Пасинках, № 563, 576 і 594 у Слободі-Шаргородській. Для Пасинок збережено атрибуцію за підписом автора.
- У Шаргороді додано до краєвидів № 612, 628, 646–647, 651 і 657. У статті про костел святого Флоріана подано № 696, 737 і 754 за описами автора. Напис на дошці потребує окремого прочитання.
- Після огляду фото № 142, 166, 173, 310–312, 324, 400, 411, 413 і 544 для публікації спершу відібрано № 173, 310, 324 і 411. Для Деребчина замість алеї № 142 обрано № 310, де видно будинок з оздобленим фронтоном біля доріжки. Призначення й власника будинку за назвою файла не встановлювали. Кожна картка вказує власну роботу й CC BY-SA 4.0. Зменшено розмір без обрізання, збережено авторство, дату, посилання й ліцензію. На кадрах немає впізнаваних людей. У Лозовій № 411 показує дерев’яний храм із дзвіницею до заміни споруди. У № 400 видно лише частину конструкції.
- Суперечливі локалізації, непевні дати та непідтверджені атрибуції залишено в записі дослідження. Звичайні повторні ракурси й серії сучасних подій не додають окремого свідчення про зміну стану пам’ятки. Справи з повторними шифрами вже відомі проєкту. Тексти рукописів за самими картками не встановлено.

- Для головних ілюстрацій додатково переглянуто № 545, 613 і 614. На № 613 добре видно два поверхи житлової кам’яниці Шаргородського замку, тоді як на № 614 дерева затуляють нижню частину споруди. Літографію перенесено до розділу про 1872 рік. У Рахнах-Лісових на № 545 видно фасад будівлі й під’їзну дорогу. Цим кадром замінено № 173. Власника за суперечливими підписами до серії не зазначено. Обидва автори позначили фотографії як власні роботи під CC BY-SA 4.0. Розмір зменшено без обрізання. На обох кадрах немає впізнаваних людей. Завантаження № 148, 547 та 548 обмежено через HTTP 429.

## Критерій завершення

Для № 1–1000 звірити порядок, перевірити описи всіх унікальних файлів, зберегти локатори й редакційні рішення. Передати решту до [наступного завдання](research-sharhorod-area-site-wikimedia-commons-1001-onward.md).

Початковий критерій для всього пошуку наведено нижче.


Задокументовано охоплення пошуку й складено звірений перелік нових місцевих матеріалів із точними локаторами та редакційними рішеннями. Якщо придатних матеріалів немає, записано межі пошуку й підстави висновку. Якщо істотний доступ недоступний, установлено конкретну залежність за правилами `tasks/TEMPLATE.md`.
