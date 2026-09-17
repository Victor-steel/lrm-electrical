# LRM Electrical Solutions — DESIGN.md

Client preview for Lewis Mitchinson. Logo-led. Not Skies Electrical.

**Live mock:** `mocks/lrm-electrical/index.html`  
**Assets:** `mocks/lrm-electrical/assets/logo.png`

## Subject

Independent domestic electrician in Carlisle. The page’s job is to get a call or a free-quote email. Audience: homeowners across Cumbria and South West Scotland.

## Brand facts (lock these)

| Field | Value |
|-------|--------|
| Business | LRM Electrical Solutions |
| Owner | Lewis Mitchinson |
| Phone | 07526 371410 (`tel:+447526371410`) |
| Email | Info@lrm-electrcial-solutions.co.uk (supplied spelling — keep in mailto) |
| Tagline | Power. Precision. Professional. |
| Base | Carlisle |
| Area | Carlisle, Cumbria and South West Scotland |
| WhatsApp | `https://wa.me/447526371410` |
| Qualified | Fully qualified electrician, BS7671 Amendment 3 |
| Experience | 5+ years |
| Call outs | Yes |
| Free quotes | Yes |
| Services | Domestic Electrical; Rewires; Consumer Unit Upgrades; Inspection & Testing; EV Charger Installation; Fault Finding & Repairs; Smoke & Heat Alarms |

Visible brand copy spells **Electrical** correctly. The email domain stays as supplied (`electrcial`) until Lewis confirms a live mailbox.

## Tokens (sampled from the badge)

| Token | Hex | Use |
| --- | --- | --- |
| Earth | `#07080A` | Hero, nav, contact, footer |
| Neutral | `#F3F5F7` | Body canvas (cool paper, not cream) |
| Plate | `#FFFFFF` | Form plate |
| Ink | `#101317` | Body type |
| Muted | `#5A646E` | Supporting copy |
| Live | `#1C7CC9` | Circuit, rings, CTAs (sampled from badge ring / R-trace) |
| Live bright | `#4AA8F0` | Blue type on black (contrast) |
| Hairline | `#D4DCE4` | Paper rules |

**Type**

- Display: Outfit 700/800 — geometric kin to the badge, not Inter (Skies) or Barlow
- Body: Source Sans 3 400/600
- Circuit / eyebrows / phone: IBM Plex Mono 400/500

**Corners:** 0. Controls are square. The only circles are circuit nodes and the badge.

## Signature

The circuit in the letter **R**: node, horizontal, diagonal step, horizontal, node.

Use it as information, not wallpaper:

- Hero traces that step like the R
- Section dividers: line · node · line
- Credential row as a horizontal circuit
- Services as a vertical spine with step-jumpers
- Form focus: a live node on the field

## Structure

Hero (stacked photo then copy on small screens; full-bleed board photograph on desktop. Get a Quote primary / Call secondary) → trust circuit (horizontal snap on mobile) → services (circuit board linking to detailed service pages) → why LRM → recent work (labelled photo slots) → reviews (empty Google slot) → about (portrait slot) → coverage → FAQs → contact + quote form (enquiry intake) → footer. Privacy at `privacy.html`.

Service detail pages reuse the same earth-black, cool-paper and live-blue system. Each opens with a service-specific stand-in image, then explains the job, the quote process, useful information to send, FAQs, related domestic services and a prefilled enquiry form.

On small screens a fixed dock keeps **Call Lewis** and **Get a quote** in the thumb zone. Nav keeps a Call control. No separate services URL.

Work and about images are `data-slot` frames so Lewis’s photos drop in later. Canonical / sitemap use the confirmed website domain `lrm-electrical-solutions.co.uk`; the supplied mailbox spelling remains separate in mailto links.

No people stock. No invented Google reviews, certificates, insurance, or accreditation logos. Work images are stand-ins until Lewis supplies his own. Locked contacts stay exact, including the supplied email spelling `electrcial`.

## Do / don’t

- Do keep phone (`tel:+447526371410`) in nav, hero, and contact
- Do keep WhatsApp (`https://wa.me/447526371410`) on the contact band
- Do spell **Electrical** correctly in visible brand copy
- Do respect `prefers-reduced-motion` (no crawling traces)
- Don’t use Skies cyan, Inter, or an 8-up identical photo-card grid
- Don’t dump stats into the first viewport
- Don’t number sections 01/02/03 — this is not a sequence
- Do keep a persistent Get a Quote control in the nav
- Don’t invent Google reviews, insurance, NICEIC/NAPIT, or hours that Lewis has not confirmed
