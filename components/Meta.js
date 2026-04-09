/**
 * Meta.js
 *
 * Handles all the metadata in the <head> of your page —
 * the stuff users don't see but search engines and social
 * media platforms read when someone shares your site.
 *
 * Content is controlled by config.js → site
 * You do not need to edit this file.
 */

import Head from 'next/head'
import config from '../config'

export default function Meta() {
  const { title, description, url, favicon } = config.site

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="icon" href={favicon} />

      {/* Open Graph — controls how your site looks when shared on social media */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />

      {/* Twitter / X card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Mobile viewport — do not remove */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
  )
}
