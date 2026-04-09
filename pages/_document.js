/**
 * _document.js
 *
 * Controls the HTML shell of your site — the <html> and <head> tags.
 *
 * What it does here:
 * - Sets the language of your site (good for accessibility and SEO)
 * - Loads your fonts from Google Fonts
 *
 * TO CHANGE YOUR FONTS:
 * 1. Go to fonts.google.com
 * 2. Find the fonts you want
 * 3. Click "Get embed code"
 * 4. Replace the <link> tags below with your new ones
 * 5. Update the font names in config.js to match
 *
 * You do not need to edit this file for anything else.
 */

import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Google Fonts — preconnect speeds up font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&family=Inter:wght@400;500&family=Space+Mono&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
