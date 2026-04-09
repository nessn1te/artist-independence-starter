/**
 * Merch.js
 *
 * A simple call-to-action block that links to your external store.
 * Works with Bandcamp, Shopify, Gumroad, or any URL.
 *
 * Content is controlled by config.js → merch
 * To disable this section: set merch.enabled = false in config.js
 */

import config from '../config'

export default function Merch() {

  if (!config.merch.enabled) return null

  const { heading, description, storeUrl, storeLabel } = config.merch

  return (
    <section className="section">
      <div className="container">

        <p className="section__heading">{heading}</p>

        <div className="merch__inner">
          <p className="merch__description">{description}</p>
          <a
            href={storeUrl}
            className="btn btn--primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {storeLabel}
          </a>
        </div>

      </div>

      <style jsx>{`
        .merch__inner {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.5rem;
        }

        .merch__description {
          color: var(--color-muted);
          font-size: 1.05rem;
          max-width: 55ch;
        }
      `}</style>
    </section>
  )
}
