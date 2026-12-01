# Eldire Photography

A component-based Next.js App Router homepage for Eldire Photography in Wicklow, Ireland.

## Getting started

Requires Node.js 20.9+.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

Open http://localhost:3000. The project uses static Next.js export for Cloudflare Pages: build command `npm run build`, output directory `out`, Node 22.

## Structure

```
src/
  app/                 # Root layout, homepage composition and global CSS
  components/
    layout/            # Responsive shell, brand and collapsible fixed sidebar
    home/              # Hero, collections, service cards, gallery, about, contact
    ui/                # Shared photo and section heading primitives
  config/site.ts       # Brand assets, contact details, navigation
  data/photography.ts  # Typed service availability and photo collections
  styles/tokens.css    # Central brand colour, spacing and typography tokens
public/images/         # Drop-in original brand and portfolio assets
```

The navigation stays fixed at viewport height with desktop expanded/collapsed modes. It remembers the preference using localStorage. Mobile uses a drawer.

## Approved reference assets

Extract the supplied `eldire-reference-assets.zip` into the repository root, preserving `public/images/`. The source files already reference those exact names. Until uploaded, sample photos and a temporary wordmark are shown. The supplied logo is unchanged except for crop and compression; the original is included in the bundle. The gallery and all design-reference images are illustrative, not the photographer's work.

## Before publishing

- Copy the original approved PNG logo into public/images and set logo in src/config/site.ts. Set compactLogo if a separate approved mark exists. Until then the site uses a temporary text wordmark.
- Replace all remote Unsplash preview URLs in src/data/photography.ts with original, authorised local photos. These are sample photos, not Eldire's portfolio. Remote image availability is not guaranteed.
- Confirm the colour tokens against the original brand guidelines. The current tokens use the previously proposed sapphire, amethyst, midnight, ivory and champagne palette.
- Supply actual contact/social details in src/config/site.ts. The booking CTA currently takes visitors to an informational contact section; no booking system or submissions are implemented.
- Dogs & Animals is the launch category. Portraits, Weddings and Events are visible as coming soon. Change the typed service status when ready.
- Typography uses system fallbacks until licensed font files are supplied. No third-party font requests at build time.

No environment variables are required for the initial homepage.

Cloudflare Pages automatic deployments use the `main` branch.

## High-resolution background assets

The following WebP files are bundled in `public/images/`:

- `page-background-4k.webp` (3840 × 2160)
- `sidebar-background-4k.webp` (2160 × 3840)
- `page-background-mobile.webp` (1920 × 1080; mobile page background)
- `sidebar-background-mobile.webp` (1080 × 1920; mobile navigation drawer)

These are upscaled from the approved generated background images, not native 4K photographs. The desktop and mobile layouts use separate correctly proportioned files without the old low-resolution fallback. The bundled hero uses the larger approved design crop (450 × 465); it is not a native high-resolution photograph. Decorative backgrounds are separate from portfolio photography.
