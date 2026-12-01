# The Kadamb website

Frontend for The Kadamb, a handcrafted wooden furniture and décor brand from Haryana, India.

Built with React, TypeScript and Vite, with React Router for the pages. three.js powers the 3D sideboard in the hero and the scroll-driven "How a Kadamb piece comes together" section on the home page. The site is enquiry-based: visitors build an enquiry list and send it on WhatsApp, with no prices or checkout.

## Run it

Needs Node.js 22.22 or newer.

```bash
npm install
npm run dev       # local dev server, http://localhost:5173
npm run build     # type-check, then build into dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Deploy

Upload the contents of `dist/` to any static host. It is a single-page app, so every path must serve `index.html`. That rule is already included for the common hosts:

- Vercel: `vercel.json`
- Netlify: `public/_redirects`
- Apache and cPanel: `public/.htaccess`

On other hosts (Nginx, S3 with CloudFront), add a rewrite from unknown paths to `/index.html`.

## Settings (.env)

Contact details and the WhatsApp button come from `.env` (copy `.env.example` if it is missing). No code changes are needed to update them.

| Variable | What it controls |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number with country code, digits only, e.g. `919876543210`. Leave empty to hide all WhatsApp links. |
| `VITE_WHATSAPP_MESSAGE` | Pre-filled first message |
| `VITE_CONTACT_PHONE` | Phone numbers in the footer and on the contact page, separated by commas |
| `VITE_CONTACT_EMAIL` | Email in the footer and on the contact page |
| `VITE_ADDRESS` | Address in the footer and on the contact page |
| `VITE_INSTAGRAM_URL`, `VITE_LINKEDIN_URL` | Social links, hidden when empty |

Values are baked in at build time: restart `npm run dev` or rebuild after changing them. On Vercel or Netlify, set the same variables in the project settings. The details in `.env` come from the company profile, and WhatsApp uses the first phone number.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/collections`, `/collections/:slug` | All pieces, or one collection, e.g. `/collections/sideboards` |
| `/products/:id` | A product, e.g. `/products/KD-BAR-01` |
| `/about` | Our story, with `#craft` and `#trade` sections |
| `/contact` | Contact form. `/contact?list=1` pre-fills it with the enquiry list. |

## Project structure

```
src/
  main.tsx, App.tsx    entry point and routes
  paths.ts             every internal URL
  assets/              the logo
  config/site.ts       settings from .env, WhatsApp and phone links
  data/                collections, products and photo URLs
  components/          layout (header, footer), product card and grid, shared sections
  features/enquiry/    the enquiry list: state, localStorage and the drawer
  pages/               one file per page; the home page's sections are in pages/home/
  hooks/               scroll reveal, header scroll state, page title
  lib/                 small helpers: class names, loading screen, WebGL check
  scenes/              three.js: core/ (renderer, wood shader, models), hero/ and build/
  styles/              stylesheet partials, imported in order by styles/index.css
public/
  models/, art/        3D models and the painting used in the hero
  favicon.ico          browser tab icon, the tree from the logo
  apple-touch-icon.png home screen icon
```

The 3D scenes are plain TypeScript modules. React mounts each one into a container, passes it state such as the chosen finish, and disposes of it when the page changes. three.js is split into its own chunk and loads only on the home page.

## Credits

- 3D models (Modern Wooden Cabinet, Brass Diya Lantern, Carved Wooden Elephant, Brass Vase 01, Potted Plant 02): [Poly Haven](https://polyhaven.com), CC0.
- Painting: *Prince Amar Singh as his own Mahout riding an Elephant*, Mewar, c. 1695, Cleveland Museum of Art 2018.140, CC0.
- Product and collection photos are Unsplash placeholders loaded from images.unsplash.com. Replace them with The Kadamb's own photography before launch.
