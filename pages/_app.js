/**
 * _app.js
 *
 * This is the root of your Next.js app. It wraps every page.
 *
 * What it does here:
 * - Loads your global CSS
 * - Reads your config.js theme values and injects them as
 *   CSS custom properties so every component can use them
 *
 * You do not need to edit this file.
 */

import '../styles/globals.css'
import config from '../config'

export default function App({ Component, pageProps }) {

  // Build CSS variable string from config.theme
  // This is what connects your config.js colors to the actual styles
  const themeVars = `
    :root {
      --color-background: ${config.theme.background};
      --color-text:       ${config.theme.text};
      --color-muted:      ${config.theme.muted};
      --color-accent:     ${config.theme.accent};
      --color-border:     rgba(255, 255, 255, 0.1);
      --font-heading:     ${config.theme.fontHeading};
      --font-body:        ${config.theme.fontBody};
      --font-mono:        ${config.theme.fontMono};
    }
  `

  return (
    <>
      {/* Inject theme variables into the page */}
      <style dangerouslySetInnerHTML={{ __html: themeVars }} />
      <Component {...pageProps} />
    </>
  )
}
