/**
 * Press.js
 *
 * Sync placements, press coverage, awards, and recognition.
 *
 * Content is controlled by config.js → press
 * To disable this section: set press.enabled = false in config.js
 */

import config from '../config'

export default function Press() {

  if (!config.press.enabled) return null

  const { heading, items } = config.press

  return (
    <section className="section">
      <div className="container">

        <p className="section__heading">{heading}</p>

        <ul className="press__list">
          {items.map((item, index) => (
            <li key={index} className="press__item">
              <span className="press__label">{item.label}</span>
              <span className="press__detail">{item.detail}</span>
            </li>
          ))}
        </ul>

      </div>

      <style jsx>{`
        .press__list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .press__item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--color-border);
        }

        .press__item:first-child {
          border-top: 1px solid var(--color-border);
        }

        .press__label {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1rem;
          color: var(--color-text);
        }

        .press__detail {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--color-muted);
          letter-spacing: 0.02em;
        }

        /* Side by side on wider screens */
        @media (min-width: 480px) {
          .press__item {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }
      `}</style>
    </section>
  )
}
