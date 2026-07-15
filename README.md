# HCU 3DGS Brush Explorer — Full Detail

A 3D Gaussian Splatting fly-through viewer showing the **full-detail, uncompressed** brush scene (50k-step training, SH degree 3), built on [@manycore/aholo-viewer](https://www.npmjs.com/package/@manycore/aholo-viewer).

## Live demos

| Scene | Detail | Live link |
|-------|--------|-----------|
| Brush 50k | **Full detail (uncompressed, ~67 MB)** | https://assamee123.github.io/HCU_3dgs_brush_hd/ |
| Brush 50k | Compressed (SOG, ~2 MB, faster) | https://assamee123.github.io/HCU_3dgs_brush/ |
| Lichtfeld | Compressed (SOG, ~6 MB) | https://assamee123.github.io/HCU_3dgs_explorer/ |

## Controls

| Key | Action |
|-----|--------|
| W / A / S / D | Move forward / left / back / right |
| Q / E | Fly up / down |
| Mouse drag | Look around |
| Scroll | Zoom (third-person) |
| Double-click | Toggle fullscreen |

## Run locally

```bash
npm install
npx vite
```

Open http://localhost:5173

## Build for deployment

```bash
npx vite build
```

Output goes to `dist/` — serve it from any static host.

> Note: this build loads a ~67 MB splat file, so the first load is slower than the compressed versions. It preserves the finest detail and full view-dependent color (spherical harmonics).
