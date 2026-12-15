# Forma Site — Design System (DESIGN.md)

## Visual World & Authority
`forma-site` inherits the established visual identity of **Forma 2.1.2** (`D:\antigravity\educatiom`): calm, light-first Apple/Cupertino editorial clarity with a single cobalt brand accent and an OLED dark mode toggle.

- **Mode:** Persuade (minimalist product showcase, verified downloads, and PC/Mobile web-access hub).
- **Elevation discipline:** Single elevation per element — flat white surfaces (`#ffffff` / `#141416`) separated from the ground (`#f2f2f7` / `#000000`) with zero nested cards and zero ghost borders; soft offset drop shadows are reserved strictly for the real floating product screenshots in the hero showcase.
- **Anti-pattern discipline:** Zero kickers/eyebrows above headings, zero same-size icon-card grids, zero gradient text, zero colored side strips, zero external font/CDN trackers, and strictly one primary CTA per viewport.

## Color Tokens
| Role | Light (`:root`) | Dark (`:root.dark`) | Usage |
|---|---|---|---|
| `--bg` | `#f2f2f7` | `#000000` | Page canvas and sticky header |
| `--surface` | `#ffffff` | `#141416` | Syllabus, Download panels, Web Access panels |
| `--surface-muted` | `#e9eaf0` | `#202024` | Quiet hover pills |
| `--text` | `#18181b` | `#f5f5f7` | Headings, strong labels, checksums |
| `--muted` | `#52535c` | `#a9a9b3` | Body copy, step instructions, metadata (≥ 6.2:1 contrast) |
| `--line` | `rgba(24,24,27,0.11)` | `rgba(255,255,255,0.13)` | 1px section and row dividers |
| `--accent` | `#0064ce` | `#5aa9ff` | Primary CTA, links, active controls |
| `--accent-hover` | `#0051a8` | `#7bbcff` | Primary CTA hover |
| `--accent-soft` | `#e4f0ff` | `#132c47` | Soft secondary buttons & text selection |
| `--accent-ink` | `#ffffff` | `#041326` | Text on primary CTA |
| `--ok` | `#137333` | `#5dd389` | Copy confirmation feedback |

## Typography
- **Primary face:** Self-hosted `Onest Variable` (Cyrillic + Latin WOFF2 subsets only, 49.6 KB total).
- **Code/Data face:** Self-hosted `IBM Plex Mono` 400 (Cyrillic + Latin WOFF2, 23.0 KB total) — reserved strictly for SHA-256 checksums, terminal verification commands, and URLs.
- **Scale & Tracking:** `h1` `clamp(2.2rem, 5vw, 3.65rem)` (`-0.035em`), `h2` `clamp(1.65rem, 3.2vw, 2.35rem)` (`-0.03em`), `h3` `1.18rem` (`-0.02em`), body `16px / 1.6`, `font-variant-numeric: tabular-nums` on version/file size/lesson counts.

## Layout & Ergonomics
- Max content container `1120px`, editorial prose measure `66ch`.
- Every interactive control enforces `min-height: 44px`.
- Tested for zero horizontal overflow (`scrollWidth <= clientWidth`) at `320px`, `390px`, `768px`, and `1280px` under strict CSP (`script-src 'self'; style-src 'self'; connect-src 'none'`).
- Browser chrome themed via `::selection`, `scrollbar-color`, `:focus-visible`, and `meta[name="theme-color"]`.
