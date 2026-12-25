"""Draw cached vector layers and optional JSON point data."""
import argparse
import json
from html import escape
from math import cos, radians, hypot
from pathlib import Path

from PIL import ImageFont
import resvg_py

from places import MAPS, settlements
from layout import layout

INK = "#173645"
PAPER = "#faf9f4"
STYLES = {
    "road": ("#ded2bd", 2.7, "none"),
    "stream": ("#b1daec", 1.6, "none"),
    "river": ("#73badc", 3.5, "none"),
    "water": ("#85c5e4", 1, "#85c5e4"),
    "boundary": ("#899890", 2, "none"),
}


def path(points):
    return "M" + " ".join(f"{x:.1f},{y:.1f}" for x, y in points)


def draw(config, points, target, theme):
    width = 2210
    height = width * config["height"] / config["width"]
    options = config[theme]
    layers = json.loads((MAPS / "data/osm.json").read_text())
    west, east, south, north = config["bounds"]
    ratio = cos(radians((north + south) / 2))
    scale = min((width-70)/((east-west)*ratio), (height-300)/(north-south))

    def project(lon, lat):
        return (width/2 + (lon-(west+east)/2)*ratio*scale,
                (height+70)/2 + ((north+south)/2-lat)*scale)

    sites = settlements()
    for site in sites.values():
        site["symbols"] = []
    for point in points:
        if not point.get("visible", True):
            continue
        if not point["category"] or not point["name"] or not point["style"]["fill"]:
            raise ValueError(point)
        key = (point["lat"], point["lon"])
        seat = next((s for s in sites.values() if (s["lat"], s["lon"]) == key), None)
        if seat is None:
            seat = sites.setdefault(key, dict(name=point.get("seat", point["name"]),
                                              lat=key[0], lon=key[1], symbols=[]))
        seat["symbols"].append(point)
    font = ImageFont.truetype(config["font"], 30)
    for site in sites.values():
        site["priority"] = config.get("priority", []).count(site["name"])
        site["xy"] = project(site["lon"], site["lat"])
        site["radius"] = max(5, len(site["symbols"])*12)
        site["size"] = (font.getlength(site["name"])+8, 35)
    for site in sites.values():
        site["stack"] = len(site["symbols"]) > 1 and any(
            other is not site and abs(other["xy"][0]-site["xy"][0]) < 38
            and abs(other["xy"][1]-site["xy"][1]) < 26 for other in sites.values())
    layout(list(sites.values()), (12, 188, width-12, height-134))
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{config["width"]}" height="{config["height"]}" viewBox="0 0 {width} {height}" font-family="Arial, sans-serif" font-weight="bold">',
           f'<rect width="100%" height="100%" fill="{PAPER}"/>',
           f'<clipPath id="area"><rect y="182" width="{width}" height="{height-307}"/></clipPath>',
           '<g clip-path="url(#area)" stroke-linejoin="round" stroke-linecap="round">']

    def text(x, y, value, size, color=INK, anchor="start", halo=0):
        outline = f' stroke="{PAPER}" stroke-width="{halo}" paint-order="stroke"' if halo else ""
        svg.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{anchor}" fill="{color}"{outline}>{escape(value)}</text>')

    def circle(x, y, radius, fill, stroke=INK):
        svg.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')

    if "boundary" in config["layers"]:
        # Join OSM member ways in either direction before filling the district.
        pending = layers["boundary"].copy()
        ring = pending.pop().copy()
        while pending:
            segment = next(line for line in pending if ring[-1] in (line[0], line[-1]))
            pending.remove(segment)
            ring.extend(segment[1:] if segment[0] == ring[-1] else segment[-2::-1])
        if ring[-1] != ring[0]:
            raise ValueError("Open district boundary")
        svg.append(f'<path d="{path([project(*p) for p in ring])}Z" fill="#fffef8"/>')
    for kind in config["layers"]:
        stroke, weight, fill = STYLES[kind]
        dash = ' stroke-dasharray="8 6"' if kind == "boundary" else ""
        lines = [path([project(*p) for p in line]) for line in layers[kind]]
        svg.append(f'<path d="{" ".join(lines)}" fill="{fill}" stroke="{stroke}" stroke-width="{weight}"{dash}/>')
    for site in sites.values():
        x, y = site["xy"]
        u, v = site["leader"]
        if hypot(x-u,y-v) > site["radius"]+12:
            svg.append(f'<path d="{path([(x,y),(u,v)])}" stroke="#536975" stroke-width="1.6"/>')
    for site in sites.values():
        x, y = site["xy"]
        symbols = site["symbols"]
        if not symbols:
            circle(x,y,5,INK,PAPER)
        for i, point in enumerate(symbols):
            offset = (i-(len(symbols)-1)/2)*24
            cx, cy = (x,y+offset) if site["stack"] else (x+offset,y)
            style = point["style"]
            details = [point["name"], point["category"], point.get("reason")]
            article = point.get("article")
            if article:
                if article.startswith("content/"):
                    article = "../" + article
                elif not article.startswith(("https://", "http://")):
                    raise ValueError(article)
                svg.append(f'<a href="{escape(article)}">')
            svg.append("<g><title>" + escape(" · ".join(filter(None, details))) + "</title>")
            if style.get("uncertain"):
                svg.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="12" fill="white" stroke="{INK}" stroke-dasharray="3 3" stroke-width="2"/>')
            else:
                circle(cx,cy,12,"white","white")
            circle(cx,cy,9 if style.get("uncertain") else 10.7,style["fill"])
            if style.get("label"):
                text(cx,cy+5,style["label"],14,style.get("text",INK),"middle")
            svg.append("</g>")
            if article:
                svg.append("</a>")
        cx, cy = site["label"]
        text(cx,cy+10,site["name"],30,anchor="middle",halo=5)
    svg.append("</g>")
    text(40,68,options["title"],61)
    text(42,112,options["subtitle"],32,"#416674")
    text(width-40,112,config["date"],27,"#416674","end")
    x = 45
    for color, label in options["legend"]:
        circle(x,152,13,color)
        text(x+24,161,label,29)
        x += font.getlength(label)*29/30+74
    if x > width+35:
        raise ValueError("Legend exceeds canvas width")
    if options.get("note"):
        text(40,height-84,options["note"],26)
    text(40,height-35,"Sharhoroots   /   © OpenStreetMap contributors  ·  openstreetmap.org/copyright  ·  Geofabrik 2020",23,"#496473")
    bar = 5*scale/111.2
    svg.append(f'<path d="M{width-45-bar}, {height-39} v8 h{bar} v-8" fill="none" stroke="{INK}" stroke-width="3"/>')
    text(width-45-bar/2,height-45,"5 км",18,anchor="middle")
    svg.append("</svg>")
    markup = "\n".join(svg)
    target.with_suffix(".svg").write_text(markup)
    target.with_suffix(".png").write_bytes(resvg_py.svg_to_bytes(svg_string=markup, font_files=[config["font"]]))
    print(target, len(sites), "labels")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--style", type=Path, default=MAPS/"style.json")
    parser.add_argument("--layer", type=Path)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    style = json.loads(args.style.read_text())
    if args.layer:
        if not args.output:
            parser.error("--layer requires --output")
        draw(style, json.loads(args.layer.read_text()), args.output, "theme")
    elif args.output:
        draw(style, [], args.output, "base")
    else:
        draw(style, [], MAPS/"base", "base")
        draw(style, json.loads((MAPS/"parishes.json").read_text()), MAPS/"parishes", "theme")
