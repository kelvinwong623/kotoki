"""Pure-Python anti-aliased RGBA PNG icon generator for KotoPad (stdlib only)."""

from __future__ import annotations

import math
from pathlib import Path
import struct
import zlib

OUTPUT_DIR = Path(__file__).resolve().parent / "public" / "icons"
ICON_SIZES = (180, 192, 512)


def _clamp01(value: float) -> float:
    if value <= 0.0:
        return 0.0
    if value >= 1.0:
        return 1.0
    return value


def _blend(
    bg_r: float,
    bg_g: float,
    bg_b: float,
    fg_r: float,
    fg_g: float,
    fg_b: float,
    alpha: float,
) -> tuple[float, float, float]:
    inv = 1.0 - alpha
    return (
        bg_r * inv + fg_r * alpha,
        bg_g * inv + fg_g * alpha,
        bg_b * inv + fg_b * alpha,
    )


def _sd_rounded_box(x: float, y: float, half_w: float, half_h: float, radius: float) -> float:
    qx = abs(x) - (half_w - radius)
    qy = abs(y) - (half_h - radius)
    ox = qx if qx > 0.0 else 0.0
    oy = qy if qy > 0.0 else 0.0
    inside = qx if qx > qy else qy
    if inside > 0.0:
        inside = 0.0
    return math.hypot(ox, oy) + inside - radius


def _sd_hseg(x: float, y: float, cy: float, half_len: float, radius: float) -> float:
    dx = abs(x) - half_len
    if dx < 0.0:
        dx = 0.0
    dy = abs(y - cy)
    return math.hypot(dx, dy) - radius


def _sd_vseg(x: float, y: float, cx: float, cy: float, half_len: float, radius: float) -> float:
    dx = abs(x - cx)
    dy = abs(y - cy) - half_len
    if dy < 0.0:
        dy = 0.0
    return math.hypot(dx, dy) - radius


def render_icon(size: int) -> bytes:
    """Render a size x size RGBA icon buffer for KotoPad using analytical SDF anti-aliasing."""
    buf = bytearray(size * size * 4)
    aa = 2.4 / size  # smooth ~1.2px edge transition in [-1, 1] coords
    inv_half = 2.0 / size

    hypot = math.hypot
    clamp01 = _clamp01

    idx = 0
    for py in range(size):
        y = (py + 0.5) * inv_half - 1.0
        # Indigo badge vertical gradient (#335993 -> #23416E centered on #2B4C7E)
        t_grad = clamp01((y + 0.94) / 1.88)
        badge_r = 51.0 + (35.0 - 51.0) * t_grad
        badge_g = 89.0 + (65.0 - 89.0) * t_grad
        badge_b = 147.0 + (110.0 - 147.0) * t_grad

        for px in range(size):
            x = (px + 0.5) * inv_half - 1.0

            # 1. Outer indigo rounded-square badge
            d_badge = _sd_rounded_box(x, y, 0.94, 0.94, 0.22)
            badge_alpha = clamp01(0.5 - d_badge / aa)
            if badge_alpha <= 0.001:
                buf[idx] = 0
                buf[idx + 1] = 0
                buf[idx + 2] = 0
                buf[idx + 3] = 0
                idx += 4
                continue

            r, g, b = badge_r, badge_g, badge_b

            # Subtle upper rim highlight inside the indigo badge
            rim_band = 1.0 - clamp01((abs(d_badge + 0.025) - 0.006) / aa)
            if rim_band > 0.0:
                rim_strength = rim_band * (0.22 if y < 0.0 else 0.08)
                r, g, b = _blend(r, g, b, 110.0, 148.0, 204.0, rim_strength)

            # 2. Soft drop shadow beneath the warm Washi circle
            d_shadow = hypot(x, y - 0.028) - 0.67
            shadow_alpha = clamp01(0.5 - d_shadow / (aa * 4.0)) * 0.24
            if shadow_alpha > 0.0:
                r, g, b = _blend(r, g, b, 18.0, 32.0, 56.0, shadow_alpha)

            # 3. Warm Washi (#FAF7F2) inner circle accent
            d_washi = hypot(x, y) - 0.66
            washi_alpha = clamp01(0.5 - d_washi / aa)
            if washi_alpha > 0.0:
                # Subtle warm edge ring (#ECE4D6) on Washi disk
                ring_alpha = clamp01(0.5 - abs(d_washi + 0.018) / aa) * 0.55
                wr, wg, wb = _blend(250.0, 247.0, 242.0, 229.0, 220.0, 205.0, ring_alpha)
                r, g, b = _blend(r, g, b, wr, wg, wb, washi_alpha)

            # 4. Vermilion (#C84B31) Hanko-seal rounded square motif
            d_hanko = _sd_rounded_box(x, y, 0.39, 0.39, 0.095)
            hanko_alpha = clamp01(0.5 - d_hanko / aa)
            if hanko_alpha > 0.0:
                # Subtle vermilion tonal depth (#CF5136 -> #BD432B)
                ht = clamp01((y + 0.39) / 0.78)
                hr = 207.0 + (189.0 - 207.0) * ht
                hg = 81.0 + (67.0 - 81.0) * ht
                hb = 54.0 + (43.0 - 54.0) * ht
                r, g, b = _blend(r, g, b, hr, hg, hb, hanko_alpha)

                # 5. Stylized Kanji "言" (koto = word) carved in warm Washi (#FAF7F2)
                d_glyph = _sd_hseg(x, y, -0.24, 0.055, 0.025)
                d2 = _sd_hseg(x, y, -0.14, 0.21, 0.025)
                if d2 < d_glyph:
                    d_glyph = d2
                d3 = _sd_hseg(x, y, -0.04, 0.13, 0.023)
                if d3 < d_glyph:
                    d_glyph = d3
                d4 = _sd_hseg(x, y, 0.055, 0.13, 0.023)
                if d4 < d_glyph:
                    d_glyph = d4
                # Bottom "口" element
                d5 = _sd_hseg(x, y, 0.15, 0.13, 0.023)
                if d5 < d_glyph:
                    d_glyph = d5
                d6 = _sd_hseg(x, y, 0.27, 0.13, 0.023)
                if d6 < d_glyph:
                    d_glyph = d6
                d7 = _sd_vseg(x, y, -0.13, 0.21, 0.06, 0.023)
                if d7 < d_glyph:
                    d_glyph = d7
                d8 = _sd_vseg(x, y, 0.13, 0.21, 0.06, 0.023)
                if d8 < d_glyph:
                    d_glyph = d8

                glyph_alpha = clamp01(0.5 - d_glyph / aa) * hanko_alpha
                if glyph_alpha > 0.0:
                    r, g, b = _blend(r, g, b, 250.0, 247.0, 242.0, glyph_alpha)

            buf[idx] = int(r + 0.5)
            buf[idx + 1] = int(g + 0.5)
            buf[idx + 2] = int(b + 0.5)
            buf[idx + 3] = int(badge_alpha * 255.0 + 0.5)
            idx += 4

    return bytes(buf)


def _png_chunk(chunk_type: bytes, data: bytes) -> bytes:
    crc = zlib.crc32(chunk_type + data) & 0xFFFFFFFF
    return struct.pack("!I", len(data)) + chunk_type + data + struct.pack("!I", crc)


def encode_png_rgba(width: int, height: int, rgba: bytes) -> bytes:
    """Encode raw RGBA bytes into a valid PNG byte stream using stdlib zlib."""
    stride = width * 4
    if len(rgba) != stride * height:
        raise ValueError(f"Expected {stride * height} RGBA bytes, got {len(rgba)}")

    scanlines = bytearray((stride + 1) * height)
    for row in range(height):
        src_start = row * stride
        dst_start = row * (stride + 1)
        scanlines[dst_start] = 0  # Filter type 0 (None)
        scanlines[dst_start + 1 : dst_start + 1 + stride] = rgba[src_start : src_start + stride]

    ihdr = struct.pack("!IIBBBBB", width, height, 8, 6, 0, 0, 0)
    idat = zlib.compress(bytes(scanlines), level=9)

    return b"".join(
        [
            b"\x89PNG\r\n\x1a\n",
            _png_chunk(b"IHDR", ihdr),
            _png_chunk(b"IDAT", idat),
            _png_chunk(b"IEND", b""),
        ]
    )


def write_icon(path: Path, size: int) -> None:
    """Generate and write a square RGBA PNG icon at the given path."""
    path.parent.mkdir(parents=True, exist_ok=True)
    rgba = render_icon(size)
    png_bytes = encode_png_rgba(size, size, rgba)
    path.write_bytes(png_bytes)


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for size in ICON_SIZES:
        out_path = OUTPUT_DIR / f"icon-{size}.png"
        write_icon(out_path, size)
        print(f"Generated {out_path} ({out_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
