# Finora

A responsive investment-services website built with Next.js 16.5, React 19, TypeScript, and Tailwind CSS 4. The attached Finora design informs the branding; the premium editorial design uses navy and cobalt, Instrument Serif accents, spacious white surfaces, and a consistent visual system across all pages. The linked stock-broker pages inform the page structure.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. If another local app has registered a service worker on that address, use http://127.0.0.1:3000; this loopback host is explicitly allowed for the development preview. For production, run `npm run build` followed by `npm start`.

## Pages

| Requested page   | Route               |
| ---------------- | ------------------- |
| Home             | `/`                 |
| About Us         | `/about`            |
| Team             | `/team`             |
| Testimonials     | `/testimonials`     |
| Services         | `/services`         |
| Services Details | `/services-details` |
| Blog             | `/blog`             |
| Blog Details     | `/blog-details`     |
| Enquire Now      | `/enquire-now`      |
| Contact Us       | `/contact`          |

Each service also has its own `/services/[slug]` page, and each article has a `/blog/[slug]` page. Unknown slugs show the custom not-found page.

## Content and components

- `data/content.json` is the main content source. Its `Finora.templateComponents.template-1` registry defines shared components and page section order. `Finora.sections` stores the content variants referenced by that registry.
- `data/type.ts` documents the content schema and the individual section, service, article, and form types.
- `data/index.ts` exposes typed content accessors and checks page-to-variant references.
- `components/sections/` contains separate components for each page section, including hero, about, services, process, testimonials, team, blog, contact, enquiry, and service details.
- `components/layout/` contains the shared topbar, responsive header, and footer.
- `components/PageRenderer.tsx` renders each page from its content registry. Dynamic detail pages use the matching service or article entry.
- All layout, typography, colors, responsive rules, hover/focus states, and decorative treatments use Tailwind CSS utilities directly in the components.
- `components/ui/styles.ts` contains reusable Tailwind utility strings for shared containers, headings, buttons, and form controls.
- `app/globals.css` contains only the Tailwind import and `@theme inline` color/font tokens. There are no custom CSS selectors, CSS modules, `@apply` rules, or inline style objects.

Blog search and category filters work together. The homepage testimonial carousel, services dropdown, mobile menu, FAQ disclosures, and back-to-top links are interactive. Next.js loading boundaries support dynamic route navigation with the installed Partial Prefetching configuration.

## Enquiry forms

The forms validate required fields, email, telephone format, service selection, experience (on the enquiry page), and consent. Submitting prepares an encoded email draft and displays an **Open Email Draft** link. The visitor reviews and sends the draft in their own email application. No email is sent automatically, and no personal details are stored by this site. A delivery API, CRM, or mail service has not been connected.

Update the illustrative email address, telephone, office details, team profiles, testimonials, and figures in `content.json` before using the template for a real business. The footer identifies these as template content.

## Images

The local photographic assets in `public/images/` were retrieved from Unsplash. Their source photo IDs are:

- trading: `1611974789855-9c2a0a7236a3`
- analytics: `1460925895917-afdab827c52f`
- office: `1497366216548-37526070297c`
- meeting: `1560472354-b33ff0c44a43`
- team-collaboration: `1521737711867-e3b97375f902`
- rohit: `1560250097-0b93528c311a`
- priya: `1580489944761-15a19d654956`
- amit: `1500648767791-00dcc994a43e`
- neha: `1494790108377-be9c29b29330`
- growth: `1579621970563-ebec7560ff3e`

`public/images/hero-finora.png` was generated using the built-in imagegen tool. Final prompt: “Use case: ads-marketing. Create a premium photorealistic website hero BACKGROUND IMAGE for Finora investment brokerage, NO TEXT, NO LOGOS, NO UI, landscape panoramic 1536x1024. Composition: confident handsome Indian male financial executive in his late 30s with dark neatly styled hair, short trimmed beard and black glasses, wearing tailored navy suit white shirt blue tie, arms folded, waist-up portrait placed on right-center, eyes looking to right. Behind him glass skyscrapers in perspective and luminous cyan financial bars and upward growth line on far right. Corporate commercial photography, cinematic soft light, convincing realistic face and hands. Colors navy blue, electric blue, icy blue. Left 45 percent is almost empty very pale icy blue atmosphere fading into glass towers, plenty of negative space. Right edge deep navy with glowing cyan charts. Bottom fades softly into pale blue. Upscale polished finance advertising aesthetic matching a light blue financial services landing page. No letters, numbers, words, labels or watermarks.”

The logo, icons, and decorative CTA illustration are code-native SVGs. Images use `next/image`; the hero is preloaded, images within the first screen load eagerly, and remaining images load lazily.
