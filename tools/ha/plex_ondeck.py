#!/usr/bin/env python3
"""Plex's On Deck and Recently Added for the kitchen display's Media page (command_line sensor.plex_on_deck).

Prints one JSON object: {"n": <on deck count>, "server": <machine id>, "deck": [...], "recent": [...]}.
Each item is {key, show, ep, pct, left, len, poster}: `ep` is "S2 E3" (or "Film"), `pct` how far in,
`left` seconds remaining, `poster` a /local/ URL. Posters are fetched once, sized for the tablet, into
/config/www/nowplaying/deck/<ratingKey>.jpg; ones no longer listed are removed.
Reads /config/.plex.json ({"url", "token"}, mode 600), as plex_art.py does.
"""
import json, os, urllib.parse, urllib.request

OUT = "/config/www/nowplaying/deck"
conf = json.load(open("/config/.plex.json"))


def req(path, accept="application/json"):
    r = urllib.request.Request(conf["url"].rstrip("/") + path, headers={
        "X-Plex-Token": conf["token"], "Accept": accept, "X-Plex-Container-Start": "0", "X-Plex-Container-Size": "10"})
    return urllib.request.urlopen(r, timeout=20)


def item(m):
    ep = m.get("type") == "episode"
    length = (m.get("duration") or 0) // 1000
    at = (m.get("viewOffset") or 0) // 1000
    thumb = m.get("grandparentThumb") if ep else m.get("thumb")
    key = str(m["ratingKey"])
    path = "%s/%s.jpg" % (OUT, key)
    if thumb and not os.path.exists(path):
        q = urllib.parse.urlencode({"width": 300, "height": 450, "minSize": 1, "upscale": 1, "url": thumb})
        try:
            open(path, "wb").write(req("/photo/:/transcode?" + q, "image/jpeg").read())
        except Exception:
            pass
    if ep:
        label = ("S%s E%s" % (m["parentIndex"], m["index"])) if m.get("parentIndex") is not None else "E%s" % m.get("index", "?")
    else:
        label = "Film · %s" % m["year"] if m.get("year") else "Film"
    return {"key": key, "show": m.get("grandparentTitle") if ep else m.get("title"), "title": m.get("title") if ep else "",
            "ep": label, "len": length, "pct": round(at / length * 100) if length else 0,
            "left": max(0, length - at), "poster": "/local/nowplaying/deck/%s.jpg" % key if os.path.exists(path) else None}


os.makedirs(OUT, exist_ok=True)
server = json.load(req("/identity"))["MediaContainer"]["machineIdentifier"]
deck = [item(m) for m in json.load(req("/library/onDeck"))["MediaContainer"].get("Metadata", [])[:10]]
recent = []
for m in json.load(req("/library/recentlyAdded"))["MediaContainer"].get("Metadata", []):
    season = None
    if m.get("type") == "season":      # a new season: show the show, labelled with the season
        season = m.get("title")
        m = dict(m, type="show", title=m.get("parentTitle") or m.get("title"), thumb=m.get("parentThumb") or m.get("thumb"))
    if m.get("type") in ("movie", "episode", "show"):
        x = item(m)
        if m.get("type") == "show":
            x["ep"] = season or "Show"
        recent.append(x)
    if len(recent) == 8:
        break
keep = {i["key"] + ".jpg" for i in deck + recent}
for f in os.listdir(OUT):
    if f not in keep:
        os.remove(os.path.join(OUT, f))
print(json.dumps({"n": len(deck), "server": server, "deck": deck, "recent": recent}))
