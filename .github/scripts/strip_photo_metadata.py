"""Remove dates, GPS and other metadata from the JPEGs and PNGs in a built site.

Pixels are untouched. Rotation and colour profiles are kept. Source photos are
not changed: run this on _site only.
"""
import pathlib, struct, sys


def orientation(exif):
    """Rotation flag (1-8) from an Exif block, or 1."""
    t = exif[6:]
    e = "<" if t[:2] == b"II" else ">"
    try:
        pos = struct.unpack(e + "I", t[4:8])[0]
        for i in range(struct.unpack(e + "H", t[pos:pos + 2])[0]):
            tag, _, _, val = struct.unpack(e + "HHIH", t[pos + 2 + i * 12:pos + 12 + i * 12])
            if tag == 0x0112:
                return val
    except struct.error:
        pass
    return 1


def jpeg(b):
    out, turn, i = [], 1, 2
    while i < len(b) and b[i] == 0xFF and b[i + 1] != 0xDA:
        if b[i + 1] == 0xFF:  # padding
            i += 1
            continue
        size = 2 + struct.unpack(">H", b[i + 2:i + 4])[0]
        seg, kind = b[i:i + size], b[i + 1]
        i += size
        if kind == 0xE1:
            if seg[4:10] == b"Exif\0\0":
                turn = orientation(seg[4:])
        # drop Photoshop blocks, comments, and the index of extra embedded images
        elif kind not in (0xED, 0xFE) and seg[4:8] != b"MPF\0":
            out.append(seg)
    if turn != 1:
        exif = b"Exif\0\0MM\0*\0\0\0\x08\0\x01" + struct.pack(">HHIHH", 0x0112, 3, 1, turn, 0) + b"\0" * 4
        # after JFIF, which has to come first
        out.insert(1 if out and out[0][1] == 0xE0 else 0, b"\xff\xe1" + struct.pack(">H", len(exif) + 2) + exif)
    body = b[i:]
    # phones append extra images with their own metadata after the main one
    end = body.find(b"\xff\xd9\xff\xd8")
    return b[:2] + b"".join(out) + (body[:end + 2] if end > 0 else body)


def png(b):
    out, i = [b[:8]], 8
    while i < len(b):
        size = 12 + struct.unpack(">I", b[i:i + 4])[0]
        if b[i + 4:i + 8] not in (b"tIME", b"tEXt", b"zTXt", b"iTXt", b"eXIf"):
            out.append(b[i:i + size])
        i += size
    return b"".join(out)


n = 0
for p in pathlib.Path(sys.argv[1]).rglob("*"):
    if p.suffix.lower() not in (".jpg", ".jpeg", ".png"):
        continue
    b = p.read_bytes()
    new = jpeg(b) if b[:2] == b"\xff\xd8" else png(b) if b[:4] == b"\x89PNG" else b
    if new != b:
        p.write_bytes(new)
        n += 1
print(f"stripped {n} images")
