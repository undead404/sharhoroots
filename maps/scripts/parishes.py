"""Build the Orthodox register layer and year-level evidence from vault tables."""
import json
import re
from pathlib import Path
from collections import Counter, defaultdict

from places import MAPS, ROOT, metadata, settlements

WINDOW = set(range(1901, 1920))
COLORS = {"ідеальна": "#008565", "добра": "#9ad965", "складна": "#ffce42",
          "проблемна": "#e24940", "немає відомостей": "#aab2b5"}
SEATS = {"Strilnyky": "Стрільники", "Rekechyntsi": "Рекечинці"}


def years(cell):
    result = set()
    for part in cell.split(","):
        match = re.fullmatch(r"\s*(\d{4})(?:[-–](\d{4}))?\s*", part)
        if not match:
            raise ValueError(cell)
        start, end = match.groups()
        result.update(range(int(start), int(end or start) + 1))
    return result & WINDOW


def records(text):
    section = text.partition("\n## Метричні книги")[2].split("\n## ")[0]
    for line in section.splitlines():
        if not re.match(r"^\|\s*\d{4}", line):
            continue
        period, ref, rest = line.strip("|").split("|", 2)
        dates = years(period)
        if dates:
            links, note = map(str.strip, rest.split("|"))
            ref = ref.strip()
            if not ref or not re.search(r"\d", ref):
                raise ValueError(line)
            yield dict(years=sorted(dates), archive=ref, links=re.findall(r"\]\((https?://[^)]+)\)", links),
                       note=note, lost=bool(re.search(r"втрачено|знищено", note.lower())), dust="дуст" in line.lower())


LOPATYNTSI = {
    "historical_inventory": {
        "archive": "ДАХмО-315-1-9319",
        "url": "https://www.familysearch.org/uk/records/images/search-results?imageGroupNumbers=119291058",
        "source": "Клірова відомість Ямпільського повіту за 1916 рік, с. 6–7, за прочитанням користувача.",
        "note": "С. 6 — Лопатинці. За с. 7 метричні книги зберігалися від 1822 року з прогалинами за 1837, 1846 і 1848 роки.",
    },
    "loss_report": "За повідомленням користувача, усі метричні книги загинули.",
}


def classify(rows, *, reported_loss=False):
    known, available, online = set(), set(), set()
    for row in rows:
        known.update(row["years"])
        if not row["dust"] and not row["lost"]:
            available.update(row["years"])
            if row["links"]:
                online.update(row["years"])
    if reported_loss and available:
        raise ValueError("Review the loss report against newly listed registers")
    if reported_loss:
        known.update(WINDOW)
    if not known:
        category = "немає відомостей"
    elif len(available) < 5:
        category = "проблемна"
    elif len(available) < 10:
        category = "складна"
    elif len(online) >= 10:
        category = "ідеальна"
    else:
        category = "добра"
    dust = {year for row in rows if row["dust"] for year in row["years"]}
    lost = {year for row in rows if row["lost"] for year in row["years"]}
    if reported_loss:
        lost.update(WINDOW)
        reason = "За повідомленням користувача, усі метричні книги втрачено. За 1901–1919 роки не збереглося жодного року записів."
    elif known:
        reason = (f"Доступно років за описом — {len(available)}, з посиланням — {len(online)}, "
                  f"виключено — {len(known - available)}.")
    else:
        reason = "У статті немає відомостей про метрики за 1901–1919 роки."
    return dict(dust=sorted(dust - available), lost=sorted(lost - available),
                without_link=sorted(available - online), category=category, count=len(available), online_count=len(online), archived=sorted(available), online=sorted(online),
                excluded=sorted(known - available), undocumented=sorted(WINDOW - known),
                reason=reason)


# Period exclusions and attribution notes are retained in the exported layer.
OUTSIDE = {
    "Penkivka-orthodox-Marymas": (
        "За уточненням упорядника, церква Різдва Богородиці вже не діяла в досліджуваний період. "
        "Справу 154 також подано для Теклівки."
    ),
    "Klekotyna-orthodox-Nicholas": "Закрита 1875 року. У Клекотині лишилася Успенська церква.",
    "Murafa-orthodox-Marymas": "Непевна атрибуція за 1786–1817 роки. Діяльність у періоді не встановлена.",
    "Rozkish-orthodox-Intercession": "Колишня церква за описом 1901 року, див. статтю поселення.",
    "Semenivka-orthodox-Demetrius": "У 1901 році належала до Михайлівки, див. статтю поселення.",
    "Mala-Derebchynka-orthodox-John-Theologian": "У 1901 році село належало до Соборно-Михайлівської парафії Деребчина.",
}
CAUTIONS = {
    "Klekotyna-orthodox-Trinity": "Імовірна Слобода-Мурафська. Справу 218 також подано для Слободи-Шаргородської.",
    "Teklivka-orthodox-Marymas": "Приписна церква з окремими книгами. Статус самостійної парафії непевний.",
    "Pasynky-orthodox-Marymas": "У 1901 році приписана до Мовчан. Рахуємо власну серію книг.",
}


def main():
    places = settlements()
    for slug in ("Popelivka", "Rekechyntsi", "Rozkish", "Sloboda-Murafska"):
        data = metadata(ROOT / f"content/settlement/{slug}.md")
        places[data["title"].split(" (")[0]] = dict(zip(("lat", "lon"), data["coordinates"]))
    # One seat outside the district has only a church coordinate.
    layer = []
    refs = defaultdict(set)
    processed = set()
    for path in sorted(ROOT.glob("content/registrar/*.md")):
        slug = path.stem.split("-orthodox-")[0]
        if slug == "Biliany":
            continue
        data = metadata(path)
        if not {"orthodox", "eastern-orthodox"}.intersection(data.get("tags", [])):
            continue
        seat = SEATS.get(slug, data["containedInPlace"].split(" (")[0])
        if path.stem == "Klekotyna-orthodox-Trinity":
            seat = "Слобода-Мурафська"
        if seat not in places and data.get("coordinates"):
            places[seat] = dict(zip(("lat", "lon"), data["coordinates"]))
        center = places[seat]
        article = str(path.relative_to(ROOT))
        rows = list(records(path.read_text()))
        for row in rows:
            refs[row["archive"]].add(article)
            row["article"] = article
        key = path.stem
        processed.add(key)
        reported_loss = key == "Lopatyntsi-orthodox-Intercession"
        evidence = LOPATYNTSI if reported_loss else {}
        result = classify(rows, reported_loss=reported_loss)
        warning = CAUTIONS.get(key, "")
        reason = OUTSIDE.get(key)
        if data.get("dissolutionDate", 9999) < 1901:
            reason = f"Припинила діяльність {data['dissolutionDate']} року."
        if reason:
            result.update(category="поза вибіркою", reason=reason)
        elif warning:
            result["reason"] += " " + warning
        layer.append(dict(name=data["title"], seat=seat, lat=center["lat"], lon=center["lon"],
                          article=article, articles=[article], records=rows, **result,
                          **evidence, caution=warning, visible=not reason,
                          style={"fill": COLORS.get(result["category"], "#aaa")}))
    missing = (set(OUTSIDE) | set(CAUTIONS) | {"Lopatyntsi-orthodox-Intercession"}) - processed
    if missing:
        raise ValueError(f"Review renamed articles: {missing}")
    counts = Counter(p["seat"] for p in layer if p["visible"])
    indices = Counter()
    for point in layer:
        seat = point["seat"]
        if counts[seat] > 1 and point["visible"]:
            point["style"]["label"] = "АБВ"[indices[seat]]
            indices[seat] += 1
        if point["caution"] and point["visible"]:
            point["style"]["uncertain"] = True
        for row in point["records"]:
            row["also_in"] = sorted(refs[row["archive"]] - {row["article"]})
    print(Counter(p["category"] for p in layer), sum(len(p["archived"]) for p in layer),
          sum(len(p["records"]) for p in layer))
    (MAPS / "parishes.json").write_text(json.dumps(layer, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
