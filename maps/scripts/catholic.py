"""Build the Roman Catholic register layer using the Orthodox map's year rules."""
import json

from parishes import COLORS, classify, records
from places import MAPS, ROOT, metadata, settlements


def main():
    places = settlements()
    layer = []
    for path in sorted(ROOT.glob("content/registrar/*-catholic.md")):
        if path.stem == "Tomashpil-catholic":
            continue
        data = metadata(path)
        seat = data["containedInPlace"].split(" (")[0]
        if seat in places:
            lat, lon = places[seat]["lat"], places[seat]["lon"]
        else:
            lat, lon = data["coordinates"]
        article = str(path.relative_to(ROOT))
        rows = list(records(path.read_text()))
        result = classify(rows)
        layer.append(dict(name=data["title"], seat=seat, lat=lat, lon=lon,
                          article=article, records=rows, **result,
                          style={"fill": COLORS[result["category"]]}))
        print(seat, result["count"], result["online_count"])
    (MAPS / "catholic.json").write_text(json.dumps(layer, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
