# 🎬 Virtual Camera Selector

A sleek, dark-themed UI for selecting virtual cinema camera setups — camera body, lens, focal length, and aperture.

Built as a standalone component for integration into video editing tools.

![Preview](https://img.shields.io/badge/status-active-brightgreen)

## Features

- **Camera Selection** — Choose from iconic cinema cameras (Red V-Raptor, Sony Venice, ARRI Alexa 35, IMAX Film Camera, etc.)
- **Lens Selection** — Spherical, anamorphic, and specialty lenses (Helios, Cooke S4, Hawk V-Lite, JDC Xtal Xpress, etc.)
- **Focal Length** — Quick-pick from common focal lengths (8mm, 14mm, 35mm, 50mm)
- **Aperture** — Visual aperture selection with iris previews (f/1.4, f/4, f/11)
- **Horizontal Scroll** — All selector rows scroll horizontally with mouse wheel support
- **Save Setups** — Save your favorite camera configurations

## Tech

Pure HTML/CSS/JS — no frameworks, no build step.

- `index.html` — Layout
- `style.css` — Dark theme styling
- `app.js` — Selection logic and scroll behavior
- `images/` — Camera, lens, and aperture thumbnails (`.webp`)

## Usage

Just open `index.html` in a browser. That's it.

```bash
# or serve locally
npx serve .
```

## License

MIT
