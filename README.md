# LML LOGISTICS — One Page Website

A modern, responsive one-page marketing website for **LML LOGISTICS**, a Nairobi based logistics and delivery company.
Tagline: *Reliable Deliveries. On Time.*

This is a standalone project, separate from any existing LML website or codebase.

## Sections

Header (sticky, mobile menu) · Hero with fleet · About Us · Our Services · How It Works · Why Choose LML? · Call to Action · Contact & Enquiry Form · Footer

## Technologies

- [React 19](https://react.dev)
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`)
- [Lucide](https://lucide.dev) icons
- Google Fonts: Archivo (headings) and Inter (body)

No backend is included in this version.

## Project structure

```
├── index.html              # HTML shell, page title, meta description, Open Graph tags
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── images/             # Optimised WebP images
└── src/
    ├── main.jsx
    ├── App.jsx             # Assembles the page sections
    ├── index.css           # Tailwind import and design tokens (colours, fonts)
    ├── data/content.js     # All copy, services, steps, contact + social placeholders
    └── components/         # One component per section + shared UI
```

Most content changes only need `src/data/content.js`.

## Getting started

Requirements: [Node.js](https://nodejs.org) 20.19+ and npm (or pnpm).

```bash
npm install        # install dependencies
npm run dev        # start the local dev server (http://localhost:3000)
npm run build      # production build into /dist
npm run preview    # preview the production build locally
```

## Before going live — replace placeholders

1. **Contact details** — phone, WhatsApp number and email in `src/data/content.js` (`contact`).
2. **Social links** — replace the `#` URLs in `socials`.
3. **Images** — the images in `public/images/` are illustrative. Replace them with real photos of the LML fleet
   (truck with trailer, Isuzu ELF with green tarpaulin, electric motorcycle with the LML-branded carrier box),
   keeping the same file names or updating the paths in the components.
4. **Logo** — the header uses a clean text-based wordmark placeholder. Swap in the official logo file when ready.

## Enquiry form — integration limitations

The enquiry form is a **frontend demonstration**. It validates required fields (name, Kenyan phone number, email,
service, pickup and destination) and shows a confirmation message, but **no data is sent anywhere**.

To receive real enquiries, connect a submission service in `src/components/EnquiryForm.jsx` (see `handleSubmit`), for example:

- [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) — POST the form values to their endpoint.
- A serverless function on Vercel that sends an email (e.g. with Resend) or saves to a database.

Live tracking, automated SMS and M-Pesa payments are described as roadmap items only, not as working features.
