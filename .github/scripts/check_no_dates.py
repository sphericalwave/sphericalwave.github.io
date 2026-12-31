"""Fail if the built site shows when a post was made. Usage: check_no_dates.py _site

Looks for every published post's date, in the usual ways of writing it, in pages,
sitemap, feed, scripts and file names, plus date tags for search engines and
dates inside photos. "Last updated" on privacy pages is allowed.
"""
import calendar, pathlib, re, sys

site = pathlib.Path(sys.argv[1])
dates = {}
for post in pathlib.Path("_posts").glob("*.*"):
    front = post.read_text().split("---")[1]
    if re.search(r"^published:\s*true", front, re.M):
        # the file name's date, and the front matter's if it has one
        for d in [post.name[:10]] + re.findall(r"^date:\s*[\"']?(\d{4}-\d\d-\d\d)", front, re.M):
            dates[d] = post.name
if not dates:
    sys.exit("no published posts found: run this from the repo root")

forms = []
for d in dates:
    y, m, day = d.split("-")
    mon = f"(?:{calendar.month_name[int(m)]}|{calendar.month_abbr[int(m)]}t?\\.?)"
    dd = f"0?{int(day)}(?:st|nd|rd|th)?"
    forms += [f"{y}[-/_.]{m}[-/_.]{day}", y + m + day, f"{mon} {dd},? {y}", f"{dd} {mon},? {y}"]
post_date = re.compile(r"(?<!\d)(?:" + "|".join(forms) + r")(?!\d)", re.I)
date_tag = re.compile(r"datePublished|dateModified|article:(?:published|modified)_time|<lastmod|<pubDate|<published>|<updated>")
photo_date = re.compile(rb"(?:19|20)\d\d:[01]\d:[0-3]\d [0-2]\d:[0-5]\d")

bad = []
for p in sorted(site.rglob("*")):
    if not p.is_file():
        continue
    name = p.relative_to(site).as_posix()
    if post_date.search(name) or re.search(r"(?<!\d)20\d\d-\d\d-\d\d(?!\d)", name):
        bad.append(f"{name}: date in the file name")
    ext = p.suffix.lower()
    if ext in (".html", ".xml", ".js", ".json", ".css", ".txt", ".svg"):
        text = p.read_text(errors="replace")
        if "privacy" in name:
            text = re.sub(r"Last updated \w+ \d+, \d{4}", "", text)
        for m in list(post_date.finditer(text)) + list(date_tag.finditer(text)):
            bad.append(f"{name}: {m.group()}")
    elif ext in (".jpg", ".jpeg", ".png") and photo_date.search(p.read_bytes()):
        bad.append(f"{name}: date inside the photo")

if bad:
    print(f"::error::{len(bad)} dates would be published")
    sys.exit("\n".join(bad[:60]))
print(f"ok: none of {len(dates)} post dates appear")
