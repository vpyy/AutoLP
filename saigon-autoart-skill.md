# SaiGon AutoArt --- Project Design & Development Skill

> **Purpose:** This file is the single source of truth for future design
> and development work on the SaiGon AutoArt landing page. Read it
> before making changes. Follow the existing decisions unless the
> project owner explicitly asks to change them.

## 1. Project overview

**Brand:** SaiGon AutoArt\
**Website type:** Single-page business / service landing page\
**Business:** Automotive modification, PPF installation, car care,
interior and exterior upgrades.\
**Initial scope:** Frontend only. No backend, database, CMS, or admin
dashboard is required.

The website should introduce the brand, present its services, showcase
completed vehicle projects and imagery, build trust, and make it easy
for visitors to contact the business.

The brand name is fixed as **SaiGon AutoArt**. Do not invent a logo,
address, phone number, business history, customer count, awards, prices,
or other factual claims. Use clearly identifiable placeholders until
real information is provided.

## 2. Design direction

**Visual concept:** Automotive Premium --- Sport Luxury.

Create the impression of a professional automotive customization and
detailing studio: confident, refined, modern, and premium. Photography
should be a major part of the experience.

Avoid generic template-like or obviously AI-generated aesthetics. Prefer
deliberate composition, strong visual hierarchy, restrained details, and
consistent spacing.

### 2.1 Approved color system

The approved palette is **light and bright**: white / ivory surfaces
with **Gold** accents and dark text for high contrast and easy
readability, reflecting a refined and premium automotive identity.

  Role                        Color        Hex
  --------------------------- ------------ -----------
  Primary background          White        `#FFFFFF`
  Secondary background        Ivory        `#FAF7F0`
  Primary accent              Gold         `#D4AF37`
  Accent hover                Dark Gold    `#B8912C`
  Gold text / icons on light  Deep Gold    `#8C6A1F`
  Primary text                Ink          `#1A1A1A`
  Secondary text              Warm Gray    `#4A463E`
  Borders / dividers          Sand         `#E6DECB`

Use the colors with restraint: - White is the dominant page background. -
Ivory separates cards and alternate content areas. - Gold is for key
calls to action, selected links, small highlights, icons, subtle
borders, fill states, and decorative bars; when gold is used as text or
icon color on white / ivory, use Deep Gold `#8C6A1F` for legibility. -
Ink and warm gray provide the main text hierarchy.

Gold should feel luxurious but controlled. Avoid large gold-filled areas
outside primary CTA blocks, excessive gold borders, or glowing effects.
On gold-filled surfaces (buttons, badges, headers, active tabs), use
dark `#101010` text/icons instead of white to maintain accessible
contrast and clear focus states. Dark photography overlays (hero,
page banners, image hover captions, lightbox) remain dark so white text
stays readable over imagery.

**Approximate visual balance:** 70% white, 18% ivory, 8% gold, 4% dark
text / surface accents. This is a guide, not a rigid rule.

### 2.2 Typography and layout

-   Use a modern, highly legible sans-serif typeface.
-   Use bold, confident headings and restrained body text.
-   Keep line lengths comfortable and spacing consistent.
-   Use large automotive photography and editorial-style compositions.
-   Favor clean grids, asymmetry where purposeful, and generous negative
    space.
-   Do not change the established layout or typography merely to add
    visual novelty.

## 3. Navigation

Use a fixed or sticky header with these navigation items:

1.  Trang chủ
2.  Giới thiệu
3.  Dịch vụ
4.  Dự án
5.  Thư viện ảnh
6.  Liên hệ

Include a prominent **ĐẶT LỊCH / TƯ VẤN** call-to-action.

Behavior: - Header may be transparent over the hero at the top of the
page. - On scroll, transition to a white solid or subtly translucent
background with dark text (white text is used only while the header is
transparent over dark hero imagery). - Navigation links smoothly scroll to their corresponding
sections. - Provide a usable mobile hamburger menu. - Keep the header
readable and unobtrusive.

## 4. Landing page sections

Keep this order unless the owner requests a change.

### 01 --- Hero

-   Full-width, preferably full-screen automotive image or video.
-   Use a dark overlay where needed for text contrast.
-   Brand title: **SAIGON AUTOART**.
-   Suggested slogan: **"Elevate Your Drive."**
-   Brief introduction to vehicle modification, PPF, care, and upgrades.
-   Primary CTA: **KHÁM PHÁ DỊCH VỤ**.
-   Secondary CTA: **LIÊN HỆ NGAY**.
-   Use restrained image zoom and text reveal.

### 02 --- About Us

-   Introduce SaiGon AutoArt and its service philosophy.
-   Combine concise copy with strong workshop or automotive imagery.
-   Do not fabricate experience, credentials, customer numbers, or
    achievements.

### 03 --- Services

Initial service categories: - **Car Modification** --- Độ xe. - **Paint
Protection Film (PPF)** --- Dán PPF. - **Interior Upgrade** --- Nâng cấp
nội thất. - **Car Detailing** --- Chăm sóc xe. - **Exterior Upgrade**
--- Nâng cấp ngoại thất.

Each service item should support: - Representative image. - Service
name. - Short description. - A clear detail / inquiry action.

Use an image-led grid or editorial card layout. Keep service content in
a separate data source so categories and descriptions can be updated
without restructuring the page. These categories are an initial working
list and may be expanded or refined when the owner provides details.

### 04 --- Featured Projects

Showcase vehicles and work completed by the business: - Vehicle images,
including before-and-after images where available. - Project name. -
Relevant service category. - Short factual description. - Optional link
to a future project detail page.

Do not present illustrative images as real completed customer projects.
Mark demo content clearly until real project material is supplied.

### 05 --- Gallery

-   Image-led masonry or editorial grid.
-   Varied image proportions with intentional composition.
-   Subtle hover zoom and overlay.
-   Click-to-open lightbox.
-   Optional category filters when there are enough images to justify
    them.

Gallery is a key section. Use relevant, consistent automotive imagery
and avoid repeating the same image without a clear reason.

### 06 --- Service Process

Present a simple four-step process: 1. Tiếp nhận yêu cầu. 2. Tư vấn và
kiểm tra xe. 3. Thực hiện dịch vụ. 4. Kiểm tra chất lượng và bàn giao.

Keep the explanation concise and easy to scan.

### 07 --- Customer Reviews

-   Customer feedback and testimonials.
-   Optional customer / vehicle photos.
-   Cards or a restrained slider.

Only use genuine reviews when provided. During development, use clearly
labelled sample content; never fabricate testimonials and present them
as real.

### 08 --- Contact and Footer

Provide editable placeholders for: - Store address. - Hotline. - Zalo. -
Facebook. - Google Maps. - Business hours.

Use a clear **LIÊN HỆ TƯ VẤN** CTA. Never invent contact details or map
locations.

## 5. Motion and interactions

Use motion to support the content, not compete with it.

Suitable effects: - Hero image slow zoom. - Text fade / reveal. -
Fade-in or slide-up on scroll. - Staggered reveal for grouped cards. -
Subtle image hover zoom. - Gallery lightbox. - Header background
transition on scroll. - Smooth section scrolling. - Before / after
comparison slider when suitable matching images exist.

Rules: - Keep transitions smooth, short, and purposeful. - Avoid running
many animations simultaneously. - Avoid excessive parallax, 3D effects,
glowing effects, and decorative motion. - Respect
`prefers-reduced-motion`. - Ensure touch devices do not depend on hover
to reveal essential information. - Animation must not harm performance
or usability.

## 6. Technical direction

Preferred stack: - React + Vite. - JavaScript or TypeScript, following
the existing project choice. - Tailwind CSS, if already configured or
selected for the project. - Framer Motion for common UI animation. -
Lucide React for icons. - Swiper only where a real carousel improves the
experience. - React Router only if the project grows beyond a single
page.

No backend or database is needed for the initial release.

**Important:** Inspect the existing repository before adding, replacing,
or upgrading dependencies. Do not migrate the stack or rewrite working
components without a clear requirement.

## 7. Suggested source organization

Use a component-based structure that is easy to maintain. Adapt to the
existing repository rather than forcing a restructure.

``` text
src/
  assets/
    images/
    videos/
  components/
    layout/
    common/
    sections/
    ui/
  data/
    services.js
    projects.js
    gallery.js
    testimonials.js
  hooks/
  pages/
  styles/
  App.jsx
  main.jsx
```

Guidelines: - Keep each major page section in its own component. -
Separate editable content from JSX. - Centralize image paths and content
data where practical. - Use reusable buttons, headings, cards, and
layout primitives. - Keep components focused and avoid unnecessary
abstraction. - Preserve existing naming conventions and architecture
when working in an established codebase.

## 8. Responsive requirements

Support: - Desktop: 1440px and above. - Laptop: 1024px--1439px. -
Tablet: 768px--1023px. - Mobile: below 768px.

Requirements: - Reflow layouts intentionally rather than simply
shrinking desktop. - Keep important vehicle subjects visible when images
are cropped. - Use responsive typography and spacing. - Ensure
navigation, gallery, lightbox, sliders, and CTAs work with touch. -
Prevent horizontal overflow. - Check mobile image loading and text
contrast.

## 9. Image and content rules

At the beginning, real business photos may not be available. Relevant
illustrative automotive images may be used temporarily.

-   Choose high-quality images relevant to modification, PPF, detailing,
    interiors, exteriors, and premium vehicles.
-   Keep the visual treatment consistent across the page.
-   Do not reuse one image throughout the site unless intentionally
    required.
-   Keep image paths centralized and easy to replace.
-   Use descriptive alt text.
-   Clearly distinguish demo imagery and sample content from real
    business work.
-   Do not invent brand facts, prices, addresses, contact information,
    reviews, or achievements.
-   Prefer real workshop and customer images as soon as the owner
    provides them.
-   Optimize images using modern formats such as WebP or AVIF where
    appropriate.

## 10. SEO and performance

Implement: - Semantic HTML landmarks. - One clear primary page heading
and a logical heading hierarchy. - Descriptive page title and meta
description. - Open Graph metadata. - Favicon. - `robots.txt` and
sitemap when preparing deployment. - Descriptive image alt text. - Lazy
loading for below-the-fold images. - Eager / prioritized loading for the
hero asset where appropriate. - Responsive image sizes and compressed
assets. - Avoid unnecessary libraries and layout shifts. - Respect
reduced-motion preferences.

Do not claim SEO rankings or guaranteed performance scores.

## 11. Quality checklist

Before considering a change complete, verify:

-   [ ] The approved white / ivory / gold palette is
    preserved.
-   [ ] No unrequested color accent has been reintroduced.
-   [ ] Existing layout and brand direction remain consistent.
-   [ ] All agreed landing page sections are present.
-   [ ] Navigation links scroll to the correct sections.
-   [ ] CTA actions have meaningful destinations or clearly marked
    placeholders.
-   [ ] Gallery and lightbox work.
-   [ ] Responsive behavior is checked at desktop, tablet, and mobile
    widths.
-   [ ] Images are relevant, optimized, and not visibly distorted.
-   [ ] No fake business claims or contact details are shown.
-   [ ] Animations are subtle and respect reduced-motion settings.
-   [ ] No console errors, broken assets, or horizontal overflow remain.

## 12. Development workflow

Work incrementally. Do not attempt to generate or rewrite the entire
website in one uncontrolled step.

1.  Inspect the current repository and identify the existing stack.
2.  Establish the design tokens, typography, and shared components.
3.  Implement the header and hero.
4.  Implement About and Services.
5.  Implement Projects and Gallery.
6.  Implement Process and Reviews.
7.  Implement Contact and Footer.
8.  Refine responsive behavior, interactions, SEO, and performance.

After each phase: - Run the project and inspect the actual result. -
Test the relevant interactions and responsive layouts. - Fix regressions
before moving forward. - Summarize files changed and any remaining
placeholders.

## 13. Change-control rules

This document is the project baseline.

-   Read this file before starting a new task or modifying an existing
    section.
-   Follow the approved design, color palette, section order, and
    content rules.
-   Do not redesign unrelated sections when asked to change one
    component.
-   If asked to change **colors only**, modify color values and
    color-related states only. Preserve layout, structure, typography,
    images, spacing, components, and animations.
-   If asked to change **content only**, do not alter layout or styling
    unless necessary.
-   If asked to change **one section**, avoid unrelated changes
    elsewhere.
-   Do not remove agreed features without permission.
-   If a request conflicts with this document, follow the owner's latest
    explicit instruction for that specific change and keep the rest of
    the baseline intact.
-   When information is missing, use an obvious editable placeholder or
    ask one focused question. Do not invent business facts.

------------------------------------------------------------------------

**Project identity:** SaiGon AutoArt\
**Tagline:** Elevate Your Drive.\
**Design system:** Automotive Premium --- Sport Luxury\
**Approved accent:** Gold\
**Primary palette:** White, Ivory, Gold, Deep Gold, Ink, Warm Gray, Sand\
**Initial scope:** Responsive frontend landing page, no backend.
