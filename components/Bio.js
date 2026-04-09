/**
 * Bio.js
 *
 * Your artist bio — paragraphs of text, with an optional photo.
 *
 * Content is controlled by config.js → bio
 * To disable this section: set bio.enabled = false in config.js
 */

import config from '../config'

export default function Bio() {

  if (!config.bio.enabled) return null

  const { heading, paragraphs, image, imageAlt } = config.bio

  return (
    <section className="section">
      <div className="container">

        <p className="section__heading">{heading}</p>

        <div className="bio__inner">

          {/* Text */}
          <div className="bio__text stack">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Optional bio photo */}
          {image && (
            <div className="bio__image-wrap">
              <img
                src={image}
                alt={imageAlt}
                className="bio__image"
              />
            </div>
          )}

        </div>
      </div>

      <style jsx>{`
        .bio__inner {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .bio__text p {
          color: var(--color-muted);
          font-size: 1.05rem;
          line-height: 1.8;
        }

        .bio__image-wrap {
          flex-shrink: 0;
        }

        .bio__image {
          width: 100%;
          max-width: 280px;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          border-radius: 4px;
        }

        @media (min-width: 640px) {
          .bio__inner {
            flex-direction: row;
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  )
}
