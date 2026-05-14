# My Side Enterprises - Freight Dispatch Marketing Site

> 🚀 **Live site:** [mysideenterprises.com](https://mysideenterprises.com)

A production marketing site I built for a real client. My Side Enterprises is a Miami-based freight dispatch company that serves owner-operators and carriers across all 48 US states. The site has been live for over a year, handling freight quote requests and driver applications around the clock.

---

## Screenshots

| | |
|---|---|
| ![Hero Section](./screenshots/hero.jpg) | ![Quote Form](./screenshots/quote-form.jpg) |
| ![Mobile View](./screenshots/mobile.jpg) | ![Contact Section](./screenshots/contact.jpg) |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Astro 5 (static output) |
| Styling | Tailwind CSS 4 (CSS-first config) |
| Language | TypeScript (strict) |
| Forms | Web3Forms (no backend required) |
| Fonts | Bricolage Grotesque + Manrope via Google Fonts |
| Deployment | Hostinger shared hosting |

---

## What the site includes

- A sticky nav with a live call button and quote CTA
- Hero section with trust badges and dual CTAs
- Services section covering Freight Dispatch, Load Booking, and Driver Recruitment
- Equipment grid for Dry Van, Reefer, Flatbed, Box Truck, and Hotshot
- Freight quote form for shippers with full validation and spam protection
- Driver application form for owner-operators looking to get dispatched
- Testimonials section (hidden via feature flag until real ones are ready)
- Contact section with phone, WhatsApp, email, address, and an embedded Google Map
- Footer with DOT and MC numbers
- Floating WhatsApp button that stays visible on every section

---

## Things I focused on technically

**Config-driven architecture.** All company info, services, and equipment data lives in one `src/config.ts` file. Changing the phone number or adding a new equipment type updates the entire site in one place. This was important because the client needed to be able to hand this off to someone else later without confusion.

**Feature flags.** The testimonials section is gated behind a boolean in config. The client asked to hide it until real reviews come in. Flipping it on takes one line change and a rebuild.

**Form handling.** Both forms post to Web3Forms. I handled three states properly: no key configured (friendly dev warning), successful submission (resets the form, shows confirmation), and network failure (shows error with phone number fallback). Honeypot field included on both forms to catch bots.

**SEO.** LocalBusiness JSON-LD structured data is baked into the head with the company DOT and MC numbers. Canonical URLs, Open Graph tags, and semantic HTML throughout.

**Accessibility.** Proper aria attributes, keyboard navigation support, and full prefers-reduced-motion support. Scroll reveal animations run once and stop completely if the user has reduced motion turned on.

**Responsive design.** Built mobile-first and tested at 360px, 768px, 1024px, and 1440px.

---

## Project Structure

```
src/
├── assets/                 Images (logo, fleet photos)
├── components/
│   ├── Nav.astro
│   ├── Hero.astro
│   ├── Services.astro
│   ├── Equipment.astro
│   ├── QuoteForm.astro
│   ├── DriverForm.astro
│   ├── Testimonials.astro  (hidden until feature flag is turned on)
│   ├── Contact.astro
│   ├── Footer.astro
│   └── WhatsAppButton.astro
├── layouts/
│   └── Layout.astro        Base HTML, meta tags, structured data, fonts
├── pages/
│   └── index.astro         Homepage that wires all sections together
├── styles/
│   └── global.css          Design tokens, typography, animation utilities
└── config.ts               Single source of truth for all site content
```

---

## Getting Started

You need [Node.js](https://nodejs.org/) 20 or newer installed.

```bash
# Clone the repo
git clone https://github.com/Umerheree/my-side-enterprises.git
cd my-side-enterprises

# Install dependencies
npm install


# Start the dev server
npm run dev
# Opens at http://localhost:4321
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your key:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `WEB3FORMS_ACCESS_KEY` | Free key from [web3forms.com](https://web3forms.com). Form submissions go to your email. |

The `.env` file is gitignored and never committed. Astro bakes the key into the static build at build time so it never touches the repo.

---

## Scripts

```bash
npm run dev        # Dev server with hot reload at localhost:4321
npm run build      # Production build to dist/
npm run preview    # Preview the production build locally
```

---

## Deploying to Hostinger

The site builds to pure static HTML, CSS, and JS so no server is needed.

```bash
npm run build
```

Upload everything inside `dist/` to `public_html/` via Hostinger hPanel File Manager. Do not upload the `dist` folder itself, only what is inside it. Then enable SSL in hPanel under the SSL section. It is free and takes about five minutes.

---

## Editing Content

Almost all content changes happen in two places:

- **`src/config.ts`** for company info, phone, email, address, services list, equipment list, and feature flags
- **`src/components/*.astro`** for section copy and layout changes

After editing, run `npm run build` and re-upload the `dist/` folder to Hostinger.

---

## License

Built for [My Side Enterprises LLC](https://mysideenterprises.com). 