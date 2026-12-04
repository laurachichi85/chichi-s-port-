"""Trace the line-art flowers into smooth vector strokes.
upscale alpha -> threshold -> thin to a 1px centre line -> walk it into chains -> join chains that
run straight through a crossing -> smooth + simplify -> JSON (points in source-pixel units)."""
import sys, json, pickle, math

w, h, bg, px, A = pickle.load(open(sys.argv[1], "rb"))
only = sys.argv[3:] or None

BOXES = {
    "rosebud": (492, 72, 590, 205), "lily": (478, 380, 602, 632), "poppies": (486, 690, 592, 932),
    "bud": (508, 1060, 568, 1200), "roses": (460, 1322, 616, 1515), "rose": (488, 1650, 598, 1800),
    "butterflower": (740, 1180, 942, 1484), "butterfly": (134, 332, 366, 506),
}
M = 4  # upscale factor

def upscale(x0, y0, x1, y1):
    sw, sh = x1 - x0 + 1, y1 - y0 + 1
    W, H = sw * M, sh * M
    up = [0.0] * (W * H)
    for Y in range(H):
        sy = min(sh - 1.001, max(0, (Y + 0.5) / M - 0.5)); iy = int(sy); fy = sy - iy
        ra, rb = A[y0 + iy], A[y0 + iy + 1]
        for X in range(W):
            sx = min(sw - 1.001, max(0, (X + 0.5) / M - 0.5)); ix = int(sx); fx = sx - ix
            up[Y * W + X] = (ra[x0 + ix] * (1 - fx) + ra[x0 + ix + 1] * fx) * (1 - fy) + \
                            (rb[x0 + ix] * (1 - fx) + rb[x0 + ix + 1] * fx) * fy
    return up, W, H

def blur(img, W, H, r=2):
    # box blur twice ~ gaussian; smooths the jaggies the low-res source leaves on the strokes
    for _ in range(2):
        tmp = [0.0] * (W * H)
        for y in range(H):
            row = img[y * W:(y + 1) * W]; s = sum(row[:r]); n = r
            for x in range(W):
                if x + r < W: s += row[x + r]; n += 1
                if x - r - 1 >= 0: s -= row[x - r - 1]; n -= 1
                tmp[y * W + x] = s / n
        res = [0.0] * (W * H)
        for x in range(W):
            col = tmp[x::W]; s = sum(col[:r]); n = r
            for y in range(H):
                if y + r < H: s += col[y + r]; n += 1
                if y - r - 1 >= 0: s -= col[y - r - 1]; n -= 1
                res[y * W + x] = s / n
        img = res
    return img

def thin(fg, W, H):
    def nb(i):
        x, y = i % W, i // W
        def g(dx, dy):
            xx, yy = x + dx, y + dy
            return 1 if 0 <= xx < W and 0 <= yy < H and (yy * W + xx) in fg else 0
        return [g(0,-1), g(1,-1), g(1,0), g(1,1), g(0,1), g(-1,1), g(-1,0), g(-1,-1)]
    changed = True
    while changed:
        changed = False
        for step in (0, 1):
            rm = []
            for i in fg:
                p = nb(i); B = sum(p)
                if B < 2 or B > 6: continue
                if sum(1 for k in range(8) if p[k] == 0 and p[(k + 1) % 8] == 1) != 1: continue
                if step == 0 and (p[0] * p[2] * p[4] or p[2] * p[4] * p[6]): continue
                if step == 1 and (p[0] * p[2] * p[6] or p[0] * p[4] * p[6]): continue
                rm.append(i)
            if rm:
                changed = True; fg.difference_update(rm)
    # drop staircase corners so the line is strictly 8-connected (no fake crossings)
    for i in list(fg):
        x, y = i % W, i // W
        has = lambda dx, dy: ((y + dy) * W + x + dx) in fg
        for a, b in (((0,-1),(1,0)), ((1,0),(0,1)), ((0,1),(-1,0)), ((-1,0),(0,-1))):
            if has(*a) and has(*b):
                c = (a[0] + b[0], a[1] + b[1])
                if not has(*c) and not has(-a[0], -a[1]) and not has(-b[0], -b[1]):
                    fg.discard(i); break
    return fg

def trace(fg, W):
    def nbrs(i):
        x, y = i % W, i // W
        return [j for j in ((y+dy)*W + x+dx for dx in (-1,0,1) for dy in (-1,0,1) if dx or dy) if j in fg]
    deg = {i: len(nbrs(i)) for i in fg}
    nodes = {i for i in fg if deg[i] != 2}
    seen = set(); chains = []
    def walk(a, b):
        ch = [a, b]; seen.add((a, b)); seen.add((b, a))
        while ch[-1] not in nodes:
            nxt = [j for j in nbrs(ch[-1]) if j != ch[-2] and (ch[-1], j) not in seen]
            if not nxt: break
            seen.add((ch[-1], nxt[0])); seen.add((nxt[0], ch[-1]))
            ch.append(nxt[0])
            if ch[-1] == ch[0]: break
        return ch
    for n in nodes:
        for j in nbrs(n):
            if (n, j) not in seen: chains.append(walk(n, j))
    for i in fg:  # closed loops without any node
        if i in nodes: continue
        for j in nbrs(i):
            if (i, j) not in seen: chains.append(walk(i, j)); break
    return [[(i % W, i // W) for i in ch] for ch in chains], {(i % W, i // W) for i in nodes}

def dist(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])

def join(chains, nodes):
    # cluster crossing pixels that sit close together
    nodes = list(nodes); cl = {}
    for n in nodes:
        for c, members in cl.items():
            if any(dist(n, m) <= 4 for m in members): members.append(n); break
        else: cl[len(cl)] = [n]
    where = {m: c for c, ms in cl.items() for m in ms}
    # drop tiny bits inside a cluster, and short spurs
    keep = []
    for ch in chains:
        a, b = where.get(ch[0]), where.get(ch[-1])
        L = len(ch)
        if a is not None and a == b and L < 12: continue
        if (a is None) != (b is None) and L < 14: continue  # spur: one free end
        keep.append(ch)
    chains = keep
    # at each cluster pair up the branches that run straight on
    def direction(ch, at_start):
        p = ch if at_start else ch[::-1]
        q = p[min(len(p) - 1, 14)]
        d = (q[0] - p[0][0], q[1] - p[0][1]); l = math.hypot(*d) or 1
        return (d[0] / l, d[1] / l)
    merged = True
    while merged:
        merged = False
        ends = {}
        for k, ch in enumerate(chains):
            for at_start in (True, False):
                c = where.get(ch[0] if at_start else ch[-1])
                if c is not None: ends.setdefault(c, []).append((k, at_start))
        best = None
        for c, es in ends.items():
            for x in range(len(es)):
                for y in range(x + 1, len(es)):
                    (k1, s1), (k2, s2) = es[x], es[y]
                    if k1 == k2: continue
                    d1, d2 = direction(chains[k1], s1), direction(chains[k2], s2)
                    cos = -(d1[0] * d2[0] + d1[1] * d2[1])  # 1 = straight through
                    if cos > 0.55 and (best is None or cos > best[0]): best = (cos, k1, s1, k2, s2)
        if best:
            _, k1, s1, k2, s2 = best
            a = chains[k1] if not s1 else chains[k1][::-1]   # a ends at the cluster
            b = chains[k2] if s2 else chains[k2][::-1]       # b starts at the cluster
            chains = [ch for k, ch in enumerate(chains) if k not in (k1, k2)] + [a + b]
            merged = True
    return [ch for ch in chains if len(ch) >= 10]

def smooth(pts, closed, passes=4, r=4):
    for _ in range(passes):
        n = len(pts); out = []
        for i in range(n):
            if not closed and (i == 0 or i == n - 1): out.append(pts[i]); continue
            sx = sy = 0; c = 0
            for k in range(-r, r + 1):
                j = i + k
                if closed: j %= n
                elif j < 0 or j >= n: continue
                sx += pts[j][0]; sy += pts[j][1]; c += 1
            out.append((sx / c, sy / c))
        pts = out
    return pts

def rdp(pts, eps):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy)
    best, bi = 0, 0
    for i in range(1, len(pts) - 1):
        p = pts[i]
        d = abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / L if L else dist(p, a)
        if d > best: best, bi = d, i
    if best <= eps: return [a, b]
    return rdp(pts[:bi + 1], eps)[:-1] + rdp(pts[bi:], eps)

# where the vine enters (top) and leaves (bottom) each flower, in source pixels (x at y=0, x at y=h)
THROUGH = {"rosebud": (56.5, 56), "lily": (46, 62.5), "poppies": (52.5, 69), "bud": (37, 33),
           "roses": (62.5, 65), "rose": (55.5, 43.5), "butterflower": None, "butterfly": None}

def sap_path(fg, W, H, a, b):
    """The route the vine takes through the flower: the shortest way along the drawn line from a to b."""
    near = lambda p: min(fg, key=lambda i: (i % W - p[0]) ** 2 + (i // W - p[1]) ** 2)
    s, t = near(a), near(b)
    # Dijkstra along the line; small gaps in the low-res art may be jumped, at a price
    import heapq
    R = 4 * M // 2
    offs = [(dx, dy, math.hypot(dx, dy)) for dx in range(-R, R + 1) for dy in range(-R, R + 1) if (dx or dy) and dx * dx + dy * dy <= R * R]
    best = {s: 0}; prev = {s: None}; heap = [(0, s)]
    while heap:
        c, i = heapq.heappop(heap)
        if i == t: break
        if c > best[i]: continue
        x, y = i % W, i // W
        for dx, dy, d in offs:
            j = (y + dy) * W + x + dx
            if j not in fg or not (0 <= x + dx < W): continue
            nc = c + (d if d < 1.5 else d * 6)
            if nc < best.get(j, 1e18):
                best[j] = nc; prev[j] = i; heapq.heappush(heap, (nc, j))
    path = []
    i = t
    while i is not None: path.append((i % W, i // W)); i = prev.get(i)
    path = path[::-1]
    out = [path[0]]
    for p in path[1:]:
        n = int(max(abs(p[0] - out[-1][0]), abs(p[1] - out[-1][1])))
        a = out[-1]
        out += [(a[0] + (p[0] - a[0]) * k / n, a[1] + (p[1] - a[1]) * k / n) for k in range(1, n + 1)]
    return out

def densify(pts, step=0.5):
    out = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        n = max(1, int(dist(a, b) / step))
        out += [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(1, n + 1)]
    return out

result = {}
for name, (x0, y0, x1, y1) in BOXES.items():
    if only and name not in only: continue
    up, W, H = upscale(x0, y0, x1, y1)
    up = blur(up, W, H, 1)
    fg = thin({i for i, a in enumerate(up) if a > 0.36}, W, H)
    sap = None
    if THROUGH[name]:
        ix, ox = THROUGH[name]
        route = sap_path(fg, W, H, (ix * M, 0), (ox * M, H - 1))
        sap = rdp(smooth([((x + 0.5) / M, (y + 0.5) / M) for x, y in route], False, 6, 5), 0.1)
    chains, nodes = trace(fg, W)
    chains = join(chains, nodes)
    strokes = []
    dense_sap = densify(sap) if sap else []
    for ch in chains:
        closed = len(ch) > 20 and dist(ch[0], ch[-1]) <= 2
        pts = smooth([((x + 0.5) / M, (y + 0.5) / M) for x, y in ch], closed)
        pts = rdp(pts, 0.12)
        if dense_sap:   # strokes the vine itself already draws on its way through are left out
            dp = densify(pts, 1)
            covered = sum(1 for p in dp if min(dist(p, q) for q in dense_sap) < 0.9)
            if covered >= 0.85 * len(dp): continue
        if pts[0][1] > pts[-1][1]: pts = pts[::-1]          # every stroke is drawn from its top end
        strokes.append([round(v, 2) for p in pts for v in p])
    strokes.sort(key=lambda s: min(s[1::2]))
    result[name] = {"w": x1 - x0 + 1, "h": y1 - y0 + 1, "s": strokes}
    if sap: result[name]["sap"] = [round(v, 2) for p in sap for v in p]
    print(name, len(strokes), "strokes", sum(len(s) // 2 for s in strokes), "pts", "sap", len(sap or []), file=sys.stderr)

with open(sys.argv[2], "w") as fh:
    fh.write("/* Flower line art as vector strokes (traced from the artwork; units = source pixels). */\n")
    fh.write("window.FLOWER_ART = " + json.dumps(result, separators=(",", ":")) + ";\n")
