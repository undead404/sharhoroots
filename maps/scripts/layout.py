"""Place dense groups first, keeping all geographic anchors fixed."""
from math import hypot


def intersects(a, b, gap=4):
    return (a[0] < b[2] + gap and b[0] < a[2] + gap
            and a[1] < b[3] + gap and b[1] < a[3] + gap)


def layout(sites, bounds):
    boxes = []
    for site in sites:
        x, y = site["xy"]
        half = site["radius"]
        vertical = min(half, 12) if not site.get("stack") else half
        if site.get("stack"):
            half = 12
        box = (x-half, y-vertical, x+half, y+vertical)
        if any(intersects(box, other, 1) for other in boxes):
            raise ValueError(f"Overlapping symbols: {site['name']}")
        boxes.append(box)

    def density(site):
        x, y = site["xy"]
        return sum(hypot(x-u, y-v) < 145 for u, v in (s["xy"] for s in sites))

    for site in sorted(sites, key=lambda s: (s["priority"], density(s), s["name"]), reverse=True):
        x, y = site["xy"]
        width, height = site["size"]
        for distance in range(site["radius"] + 7, 320, 6):
            offsets = [(1, 0), (-1, 0), (0, -1), (0, 1), (0.35, -1), (-0.35, -1), (0.35, 1), (-0.35, 1),
                       (1, -0.75), (-1, -0.75), (1, 0.75), (-1, 0.75)]
            for dx, dy in offsets:
                cx = x + dx * (distance + width/2)
                cy = y + dy * (distance + height/2)
                rect = (cx-width/2, cy-height/2, cx+width/2, cy+height/2)
                if rect[0] < bounds[0] or rect[1] < bounds[1] or rect[2] > bounds[2] or rect[3] > bounds[3]:
                    continue
                if any(intersects(rect, box) for box in boxes):
                    continue
                tx = max(rect[0], min(rect[2], x))
                ty = max(rect[1], min(rect[3], y))
                if any(any(intersects((a,b,a,b), box, 2) for box in boxes)
                       for i in range(1, 20)
                       for a,b in [(x+(tx-x)*i/20, y+(ty-y)*i/20)]
                       if hypot(a-x,b-y) > site["radius"]*1.45+3):
                    continue
                site["label"] = (cx, cy)
                site["leader"] = (tx, ty)
                boxes.append(rect)
                break
            if "label" in site:
                break
        else:
            raise ValueError(f"No label space: {site['name']}")
