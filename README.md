# Softvision – static website

Static HTML/CSS version of the Softvision (softvison.com) pages, converted from the Elementor template export of 19 Dec 2026.

| Page | File |
|---|---|
| Home | `index.html` |
| About Us | `about-us.html` |
| Services | `services.html` |
| Packages | `packages.html` |
| Contact Us | `contact-us.html` |
| SEO Audit | `seo-audit.html` |

## Structure

- `css/style.css` – shared styles: layout, header, footer, buttons, forms, mobile menu
- `css/<page>.css` – the styles of each page's own sections (colours, sizes, spacing from Elementor)
- `js/main.js` – mobile menu and the logo carousels

## Notes

- Images and videos are still loaded from `softvison.com/wp-content/uploads/…`. If the WordPress site is removed, they need to be copied into this repo.
- Forms open the visitor's email app (`mailto:info@softvision.com`). A static site cannot send email by itself; connect a form service (e.g. Formspree) if you need real submissions.
- Breakpoints follow Elementor: tablet ≤ 1024px, mobile ≤ 767px.
