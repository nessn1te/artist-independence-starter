/**
 * ============================================================
 *  ARTIST SOVEREIGNTY STARTER TEMPLATE
 *  by Ness Nite — nessnite.art/independence-kit
 * ============================================================
 *
 *  THIS IS THE ONLY FILE YOU NEED TO EDIT.
 *
 *  Every piece of text, color, link, and section on your site
 *  is controlled from here. You do not need to touch any other
 *  file to make this site your own.
 *
 *  HOW TO USE:
 *  - Replace the placeholder values below with your own info
 *  - Save the file
 *  - Your site updates automatically
 *
 *  HOW TO REMOVE A SECTION:
 *  - Set its "enabled" field to false
 *  - Example: change  enabled: true  to  enabled: false
 *  - That section will disappear from your site
 *
 * ============================================================
 */

const config = {

  // ----------------------------------------------------------
  // SITE METADATA
  // Shows up in browser tabs and search results
  // ----------------------------------------------------------
  site: {
    title: "Your Name — Artist",
    description: "Your one-line bio or tagline goes here. Keep it under 160 characters for best results on search engines.",
    url: "https://yoursite.com", // Your live URL once deployed
    favicon: "/favicon.ico",    // Replace with your own icon in the /public folder
  },

  // ----------------------------------------------------------
  // THEME — COLORS & FONTS
  // Change these to match your brand
  // ----------------------------------------------------------
  theme: {
    // Background and text
    background: "#0a0a0a",   // Page background — dark by default
    text: "#f0f0f0",         // Main body text color
    muted: "#888888",        // Subdued text — captions, labels, footers

    // Accent color — used for highlights, hover states, and links
    // This is the main color that represents YOUR brand
    accent: "#c8ff00",       // Change this to your color

    // Font families
    // These load from Google Fonts — see pages/_document.js to swap fonts
    fontHeading: "'Space Grotesk', sans-serif",
    fontBody: "'Inter', sans-serif",
    fontMono: "'Space Mono', monospace",
  },

  // ----------------------------------------------------------
  // HERO SECTION — the first thing visitors see
  // ----------------------------------------------------------
  hero: {
    enabled: true,
    name: "Your Name",
    tagline: "Your tagline — genre, vibe, or one sentence about your work.",
    // Your press or artist photo — place the image in the /public folder
    // and update the filename here
    image: "/hero-photo.jpg",
    imageAlt: "Photo of Your Name",
    // Buttons that appear below your name
    // You can add, remove, or reorder these
    cta: [
      { label: "Listen Now",   href: "https://open.spotify.com/artist/your-id", primary: true  },
      { label: "Get in Touch", href: "#contact",                                 primary: false },
    ],
  },

  // ----------------------------------------------------------
  // MUSIC SECTION — embed your latest releases
  // ----------------------------------------------------------
  music: {
    enabled: true,
    heading: "Music",
    // Paste embed URLs from Spotify, Bandcamp, SoundCloud, or YouTube
    // To get a Spotify embed URL:
    //   1. Open the album/track in Spotify
    //   2. Click the three dots → Share → Embed
    //   3. Copy the src URL from the embed code and paste it below
    embeds: [
      {
        label: "Your Latest Release — 2024",
        src: "https://open.spotify.com/embed/album/your-album-id",
        height: 352,
      },
      // Add more embeds by copying the block above
      // Remove embeds by deleting the block
    ],
  },

  // ----------------------------------------------------------
  // BIO SECTION — your story
  // ----------------------------------------------------------
  bio: {
    enabled: true,
    heading: "About",
    // Write as many paragraphs as you need
    // Each item in this list becomes its own paragraph
    paragraphs: [
      "Your Name is a [genre] artist based in [city]. Write a sentence or two about your background and what makes your music distinct.",
      "This is a second paragraph. Talk about your influences, your process, or what you're working on now.",
      "This is optional — delete this paragraph if two is enough.",
    ],
    // Optional: a press photo for the bio section
    // Leave as null to show text only
    image: null,
    imageAlt: "Your Name in the studio",
  },

  // ----------------------------------------------------------
  // PRESS / SYNC CREDITS — your placements and recognition
  // ----------------------------------------------------------
  press: {
    enabled: true,
    heading: "Press & Placements",
    items: [
      { label: "Publication or Network Name", detail: "Article title or placement detail — Year" },
      { label: "Another Publication",         detail: "Another placement — Year" },
      { label: "Award or Recognition",        detail: "Brief description — Year" },
      // Add more by copying a line above
      // Remove by deleting a line
    ],
  },

  // ----------------------------------------------------------
  // MERCH / STORE — link to your store
  // ----------------------------------------------------------
  merch: {
    enabled: true,
    heading: "Merch",
    description: "A one-line description of what you're selling — physical merch, digital downloads, whatever it is.",
    // Link to your store — Bandcamp, Shopify, Gumroad, etc.
    storeUrl: "https://yourname.bandcamp.com",
    storeLabel: "Shop Now",
  },

  // ----------------------------------------------------------
  // CONTACT / BOOKING
  // ----------------------------------------------------------
  contact: {
    enabled: true,
    heading: "Contact",
    description: "For bookings, sync licensing, press, and general inquiries.",
    email: "your@email.com",
    // Optional: a booking or management contact separate from your personal email
    // Set to null to hide
    bookingEmail: null,
    bookingLabel: "Booking",
  },

  // ----------------------------------------------------------
  // SOCIAL LINKS — shown in the footer and hero
  // Set href to null to hide a platform you're not on
  // ----------------------------------------------------------
  social: [
    { label: "Instagram", href: "https://instagram.com/yourhandle",       icon: "instagram" },
    { label: "TikTok",    href: "https://tiktok.com/@yourhandle",          icon: "tiktok"    },
    { label: "Spotify",   href: "https://open.spotify.com/artist/your-id", icon: "spotify"   },
    { label: "Bandcamp",  href: "https://yourname.bandcamp.com",           icon: "bandcamp"  },
    { label: "YouTube",   href: null,                                      icon: "youtube"   },
    // Set href to null to hide, or add new platforms by copying a line
  ],

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    credit: "Built with the Ness Nite Independence Kit", // Feel free to keep this or remove it
    showYear: true, // Shows the current year automatically
  },

}

module.exports = config
