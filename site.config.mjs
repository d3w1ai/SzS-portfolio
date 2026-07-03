/**
 * ============================================================================
 *  SITE CONTENT — EDIT THIS FILE ONLY
 * ============================================================================
 *  This is the single source of truth for ALL text, images, videos and links
 *  on the site. You never need to touch anything inside src/ to update
 *  content — just edit the values below and redeploy.
 *
 *  Anything marked  ⚠️ PLACEHOLDER  must be replaced with real content
 *  before (or shortly after) going live.
 *
 *  Quick reference:
 *   - YouTube ID = the 11-character code from a YouTube URL.
 *     For https://www.youtube.com/watch?v=M7lc1UVf-VE the ID is "M7lc1UVf-VE".
 *   - Images live in the /public/images/ folder. Drop your file there and
 *     write its path below as "/images/your-file.jpg".
 * ============================================================================
 */

export default {
  // --------------------------------------------------------------------------
  // BASICS & SEO
  // --------------------------------------------------------------------------
  name: "Sonia Szyc",

  // ⚠️ PLACEHOLDER — one-line tagline shown under the name in the hero.
  tagline: "Aktorka i wokalistka",

  // Used in the browser tab and search results.
  seoTitle: "Sonia Szyc — aktorka i wokalistka",

  // ⚠️ PLACEHOLDER — short description for Google / social media previews
  // (max ~155 characters).
  seoDescription:
    "Oficjalna strona Soni Szyc — aktorki i wokalistki. Showreel, galeria zdjęć, występy muzyczne i kontakt dla castingów.",

  // ⚠️ PLACEHOLDER — image shown when the site is shared on social media.
  // Replace /public/og-image.jpg with a real photo, 1200×630 px, JPG.
  ogImage: "/og-image.jpg",

  // --------------------------------------------------------------------------
  // HERO / SHOWREEL
  // --------------------------------------------------------------------------
  showreel: {
    // ⚠️ PLACEHOLDER — replace with the YouTube ID of the real acting showreel.
    youtubeId: "M7lc1UVf-VE",
    // Accessible label for the video (not visible on the page).
    title: "Showreel aktorski — Sonia Szyc",
  },

  // Text on the main contact button in the hero.
  heroCtaLabel: "Skontaktuj się",

  // --------------------------------------------------------------------------
  // PHOTO GALLERY
  // --------------------------------------------------------------------------
  // Each entry: { src, alt, ratio }
  //  - src:   path to the image inside /public
  //  - alt:   short description of the photo (important for accessibility/SEO)
  //  - ratio: "portrait" (2:3, e.g. 1200×1800 px) or "landscape" (3:2, e.g. 1800×1200 px)
  //
  // ⚠️ PLACEHOLDER — all six images below are grey placeholder graphics.
  // Replace the .svg files in /public/images/ with real stills (JPG,
  // ~1200–1800 px on the long edge, under ~400 KB each) and update the
  // paths + alt texts here. You can add or remove entries freely —
  // the grid adapts automatically.
  gallery: [
    { src: "/images/gallery-01.svg", alt: "Zdjęcie portretowe 1 — do podmiany", ratio: "portrait" },
    { src: "/images/gallery-02.svg", alt: "Kadr z planu 1 — do podmiany", ratio: "landscape" },
    { src: "/images/gallery-03.svg", alt: "Zdjęcie portretowe 2 — do podmiany", ratio: "portrait" },
    { src: "/images/gallery-04.svg", alt: "Zdjęcie portretowe 3 — do podmiany", ratio: "portrait" },
    { src: "/images/gallery-05.svg", alt: "Kadr z planu 2 — do podmiany", ratio: "landscape" },
    { src: "/images/gallery-06.svg", alt: "Zdjęcie portretowe 4 — do podmiany", ratio: "portrait" },
  ],

  // --------------------------------------------------------------------------
  // MUSIC — singing performances
  // --------------------------------------------------------------------------
  // Each entry: { youtubeId, title }. Title is shown under the video.
  // ⚠️ PLACEHOLDER — replace both IDs and titles with real performances.
  // Add or remove entries freely.
  music: [
    {
      youtubeId: "M7lc1UVf-VE", // ⚠️ PLACEHOLDER YouTube ID
      title: "Występ wokalny — tytuł do podmiany",
    },
    {
      youtubeId: "M7lc1UVf-VE", // ⚠️ PLACEHOLDER YouTube ID
      title: "Występ wokalny — tytuł do podmiany",
    },
  ],

  // --------------------------------------------------------------------------
  // BIO / ABOUT
  // --------------------------------------------------------------------------
  // ⚠️ PLACEHOLDER — replace with the real biography.
  // Each string in the array is one paragraph.
  bio: [
    "Sonia Szyc jest aktorką i wokalistką młodego pokolenia. [TEKST ZASTĘPCZY — tutaj wstaw pierwszy akapit prawdziwej biografii: wykształcenie, początki kariery, najważniejsze role filmowe i teatralne.]",
    "[TEKST ZASTĘPCZY — drugi akapit: działalność muzyczna, repertuar, koncerty, współprace artystyczne.]",
    "[TEKST ZASTĘPCZY — trzeci akapit: plany, aktualne projekty, dostępność do castingów.]",
  ],

  // Award callout — highlighted line inside the bio section.
  award: {
    label: "Wyróżnienie",
    text: "Laureatka nagrody Mastercard Rising Star przyznawanej na festiwalu Mastercard OFF CAMERA w Krakowie.",
  },

  // --------------------------------------------------------------------------
  // PRESS
  // --------------------------------------------------------------------------
  // Each entry: { title, outlet, url }.
  // url is optional — set it to null for items without a link.
  // ⚠️ PLACEHOLDER — replace all three entries with real press mentions.
  press: [
    {
      title: "„Tytuł artykułu do podmiany — wywiad z Sonią Szyc”",
      outlet: "Nazwa redakcji",
      url: "https://example.com", // ⚠️ PLACEHOLDER link — replace or set to null
    },
    {
      title: "„Tytuł recenzji lub materiału do podmiany”",
      outlet: "Nazwa redakcji",
      url: "https://example.com", // ⚠️ PLACEHOLDER link — replace or set to null
    },
    {
      title: "„Tytuł materiału bez linku — do podmiany”",
      outlet: "Nazwa redakcji",
      url: null, // no link — item shows as plain text
    },
  ],

  // --------------------------------------------------------------------------
  // CONTACT — the most important section
  // --------------------------------------------------------------------------
  // ⚠️ PLACEHOLDER — replace with the real contact e-mail address.
  email: "kontakt@example.com",

  // Real Instagram profile (already correct).
  instagram: "https://www.instagram.com/soniaaszyc/",
  instagramHandle: "@soniaaszyc",

  // Short line above the e-mail address in the contact section.
  contactNote:
    "Zapytania dotyczące castingów, współpracy i koncertów prosimy kierować mailowo.",
};
