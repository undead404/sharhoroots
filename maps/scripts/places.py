import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
MAPS = ROOT / "maps"


def metadata(path):
    return yaml.safe_load(path.read_text().split("---", 2)[1])


def settlements():
    district = (ROOT / "content/administrative-division/Sharhorod-raion.md").read_text()
    table = district.split("### Ради й поселення перед реформою 2020 року")[1].split("\n### ")[0]
    names = re.findall(r"^\| \[\[.+?\\\|(.+?)\]\]", table, re.M)
    assert len(set(names)) == 62
    result = {}
    for path in sorted((ROOT / "content/settlement").glob("*.md")):
        data = metadata(path)
        name = data["title"].split(" (")[0]
        if name in names and data.get("coordinates"):
            result[name] = dict(name=name, lat=data["coordinates"][0], lon=data["coordinates"][1],
                                article=f"content/settlement/{path.name}")
    if len(result) != 62:
        raise ValueError(set(names) - result.keys())
    return result
