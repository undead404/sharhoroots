"""Extract a small vector cache from the Geofabrik Ukraine snapshot."""
import json
import sys

import osmium

from places import MAPS


class Region(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.nodes = {}
        self.layers = {key: [] for key in ("water", "river", "stream", "road")}
        self.borders = {}
        self.places = {}

    def node(self, node):
        if 48.51 < node.location.lat < 49.03 and 27.8 < node.location.lon < 28.64:
            self.nodes[node.id] = [round(node.location.lon, 5), round(node.location.lat, 5)]
            if node.tags.get("place") in ("town", "village", "hamlet"):
                self.places[node.tags.get("name")] = self.nodes[node.id]

    def way(self, way):
        tags = way.tags
        kind = None
        if tags.get("natural") == "water" or tags.get("landuse") in ("reservoir", "basin"):
            kind = "water"
        elif tags.get("waterway") in ("river", "stream"):
            kind = tags["waterway"]
        elif tags.get("highway") in ("trunk", "primary", "secondary", "tertiary"):
            kind = "road"
        if not way.nodes:
            return
        points = [self.nodes[n.ref] for n in way.nodes if n.ref in self.nodes]
        if len(points) < 2:
            return
        if kind:
            self.layers[kind].append(points)
        self.borders[way.id] = points

    def relation(self, relation):
        if relation.tags.get("name") == "Шаргородський район" and relation.tags.get("type") == "boundary":
            print(relation.id, relation.tags)
            self.layers["boundary"] = [self.borders[m.ref] for m in relation.members if m.type == "w"]


region = Region()
region.apply_file(sys.argv[1])
print({k: len(v) for k, v in region.layers.items()})
(MAPS / "data/osm.json").write_text(json.dumps(region.layers, separators=(",", ":")))
(MAPS / "data/check.json").write_text(json.dumps(region.places, ensure_ascii=False))
