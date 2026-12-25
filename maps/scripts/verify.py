"""Check the article snapshot, period arithmetic and map exports offline."""
import json
from itertools import combinations
from math import dist
from xml.etree import ElementTree

from PIL import Image

from parishes import classify, records
from places import MAPS, ROOT, settlements


def check_years():
    def sample(end, note="", link=""):
        return list(records(f"\n## Метричні книги\n| 1899-{end} | A-1 | {link} | {note} |"))

    assert len({classify(sample(year))["category"] for year in (1904, 1905, 1910)}) == 3
    dusty = sample(1919, "Недоступна через дуст")
    assert classify(dusty)["count"] == 0
    assert classify(dusty + sample(1905)*2)["count"] == 5
    assert classify(sample(1910, link="[копія](https://example.org/)"))["online_count"] == 10
    assert classify([])["category"] != classify(dusty)["category"]


def check_geography():
    lines = json.loads((MAPS/"data/osm.json").read_text())["boundary"]
    edges = [(a, b) for line in lines for a, b in zip(line,line[1:])]
    for site in settlements().values():
        x, y = site["lon"], site["lat"]
        crosses = sum((v>y) != (q>y) and x < u + (y-v)*(p-u)/(q-v)
                      for (u,v),(p,q) in edges)
        assert crosses % 2, site["name"]


def verify():
    check_years()
    check_geography()
    points = json.loads((MAPS/"parishes.json").read_text())
    paths = [ROOT / path for p in points for path in p["articles"]]
    assert len(paths) == len(set(paths)) and all(p.exists() for p in paths)
    for point in points:
        assert set(point["online"]) <= set(point["archived"]) <= set(range(1901,1920))
        assert point["count"] == len(set(point["archived"]))
    visible = [p for p in points if p["visible"]]
    by_seat = {p["seat"]: p for p in visible}
    assert all(p["seat"] != "Біляни" for p in points)
    konatkivtsi = by_seat["Конатківці"]
    assert konatkivtsi["archived"] == list(range(1901, 1920))
    assert konatkivtsi["category"] == "добра" and not konatkivtsi["online"]
    assert any(row["archive"] == "ДАВіО-904-26-168" for row in konatkivtsi["records"])
    penkivka = [p for p in visible if p["seat"] == "Пеньківка"]
    assert len(penkivka) == 1 and penkivka[0]["category"] == "добра"
    assert "Михаїла" in penkivka[0]["name"] and "label" not in penkivka[0]["style"]
    lost = by_seat["Лопатинці"]
    assert lost["category"] == "проблемна" and lost["count"] == 0
    assert lost["lost"] == list(range(1901, 1920)) and not lost["online"]
    assert not lost["records"] and lost["historical_inventory"]["archive"]
    pair = [p for p in visible if p["seat"] == "Копистирин"]
    assert [(p["style"]["label"], p["count"]) for p in pair] == [("А",17), ("Б",18)]
    assert len({(p["lat"], p["lon"]) for p in pair}) == 1
    assert len({p["article"] for p in pair}) == 2
    style = json.loads((MAPS/"style.json").read_text())
    for file, expected in (("base", []), ("parishes", visible)):
        svg = ElementTree.parse(MAPS/f"{file}.svg")
        labels = [t.text for t in svg.findall(".//{*}text")]
        assert all(labels.count(name) == 1 for name in settlements())
        assert len(svg.findall(".//{*}title")) == len(expected)
        if expected:
            assert "Біляни" not in labels
            assert labels.count("Копистирин") == 1
            assert {a.get("href") for a in svg.findall(".//{*}a")} == {
                "../" + p["article"] for p in expected
            }
        assert any("OpenStreetMap" in t for t in labels)
        dots = [tuple(float(c.get(k)) for k in ("cx","cy")) for c in svg.findall(".//{*}circle")
                if float(c.get("cy")) > 180 and float(c.get("r")) < 12]
        assert all(dist(a,b) > 22 for a,b in combinations(dots,2))
        with Image.open(MAPS/f"{file}.png") as img:
            assert img.size == (style["width"],style["height"])
            img.verify()
        print(file, len(dots), "anchors and symbols,",len(expected),"thematic points")


if __name__ == "__main__":
    verify()
