# Placeholder Image Slots & Replacement Guide

All images are stored as high-resolution sources in `src/assets/placeholders/sources/` and pre-optimized at build time into responsive **AVIF** and **WebP** (`480w`, `960w`, `1440w`, plus `1920w` for hero) inside `public/images/optimized/` via `npm run optimize:images` (which runs automatically before `npm run build`).

> **Important:** Never bake text, logos, or prices into photography. Keep subjects warm, natural, well-lit, and free of watermarks.

## How to Replace With Real Photography

1. Save your photo with the **exact filename** below into `src/assets/placeholders/sources/` (PNG, JPG, or WebP).
2. Match or exceed the recommended pixel dimensions and aspect ratio.
3. Run `npm run optimize:images` (or `npm run build`) to regenerate AVIF/WebP `srcset` files and blur placeholders.

## Required Image Slots

| Filename                  | Dimensions    | Aspect Ratio | Subject / Placement                                                                       |
| :------------------------ | :------------ | :----------- | :---------------------------------------------------------------------------------------- |
| `hero.png`                | `1920 x 1080` | `16:9`       | Serene Kerala-style Ayurvedic treatment suite, warm brass lamps, teakwood, fresh herbs    |
| `about-sanctuary.png`     | `1200 x 900`  | `4:3`        | Reception / herbal apothecary / tranquil courtyard in M.P. Nagar                          |
| `service-abhyanga.png`    | `1200 x 900`  | `4:3`        | Warm herbal oil poured into brass bowl (`kinnam`) beside linen treatment table            |
| `service-shirodhara.png`  | `1200 x 900`  | `4:3`        | Traditional copper Shirodhara vessel (`dhara patra`) suspended over carved wooden `droni` |
| `service-panchakarma.png` | `1200 x 900`  | `4:3`        | Ayurvedic medicinal herbs, earthen pots, and brass mortar & pestle                        |
| `service-kerala.png`      | `1200 x 900`  | `4:3`        | Authentic Kerala teak `droni` table with warm medicated oil vessels                       |
| `service-udvartana.png`   | `1200 x 900`  | `4:3`        | Finely ground herbal _churna_ powders in ceramic/brass bowls                              |
| `service-reflexology.png` | `1200 x 900`  | `4:3`        | Brass _Kansa_ vatki bowl and warm sesame oil foot care setup                              |
| `service-couple.png`      | `1200 x 900`  | `4:3`        | Twin-bed couple sanctuary suite with soft linen and warm ambient lighting                 |
| `service-membership.png`  | `1200 x 900`  | `4:3`        | Herbal tea service in brass/clay cups after a restorative session                         |
| `therapist-1.png`         | `800 x 1000`  | `4:5`        | Portrait of Lead Vaidya / Senior Ayurvedic Physician (calm, natural light)                |
| `therapist-2.png`         | `800 x 1000`  | `4:5`        | Portrait of Senior Kerala Panchakarma Specialist                                          |
| `therapist-3.png`         | `800 x 1000`  | `4:5`        | Portrait of Senior Female Abhyanga & Shirodhara Therapist                                 |
| `therapist-4.png`         | `800 x 1000`  | `4:5`        | Portrait of Marma & Foot Reflexology Practitioner                                         |
| `gallery-1.png`           | `1200 x 900`  | `4:3`        | Treatment suite interior with teakwood and natural stone                                  |
| `gallery-2.png`           | `900 x 1200`  | `3:4`        | Vertical detail of Shirodhara copper pot & brass oil lamp                                 |
| `gallery-3.png`           | `1200 x 900`  | `4:3`        | Freshly prepared _kizhi_ herbal poultices                                                 |
| `gallery-4.png`           | `1200 x 900`  | `4:3`        | Herbal apothecary shelves with traditional oils                                           |
| `gallery-5.png`           | `900 x 1200`  | `3:4`        | Vertical calm courtyard / relaxation lounge corner                                        |
| `gallery-6.png`           | `1200 x 900`  | `4:3`        | Post-therapy herbal _kashayam_ tea & brass tray                                           |
