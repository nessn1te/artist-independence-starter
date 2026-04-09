/**
 * Hero.js
 *
 * The first section visitors see — your name, tagline, photo, and main CTAs.
 *
 * Content is controlled by config.js → hero
 * To disable this section: set hero.enabled = false in config.js
 */

import config from '../config'

export default function Hero() {

  // If this section is turned off in config, render nothing
  if (!config.hero.enabled) return null

  const { name, tagline, image, imageAlt, cta } = config.hero

  return (
    <section className="hero">
      <div className="container">
        <div className="hero__inner">

          {/* Text content */}
          <div className="hero__text">
            <h1 className="hero__name">{name}</h1>
            <p className="hero__tagline">{tagline}</p>

            {/* CTA buttons */}
            {cta && cta.length > 0 && (
              <div className="hero__cta">
                {cta.map((button, index) => (
                  <a
                    key={index}
                    href={button.href}
                    className={`btn ${button.primary ? 'btn--primary' : 'btn--secondary'}`}
                  >
                    {button.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Artist photo — only renders if an image is set in config */}
          {image && (
            <div className="hero__image-wrap">
              <img
                src={image}
                alt={imageAlt}
                className="hero__image"
              />
            </div>
          )}

        </div>
      </div>

      <style jsx>{`
        .hero {
          padding: 6rem 0 5rem;
        }

        .hero__inner {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .hero__name {
          margin-bottom: 1rem;
        }

        .hero__tagline {
          font-size: clamp(1rem, 2.5vw, 1.2rem);
          color: var(--color-muted);
          max-width: 50ch;
          margin-bottom: 2rem;
        }

        .hero__cta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .hero__image-wrap {
          width: 100%;
          max-width: 320px;
        }

        .hero__image {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          border-radius: 4px;
          filter: grayscale(20%);
        }

        /* Tablet and up — side by side layout */
        @media (min-width: 640px) {
          .hero__inner {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }

          .hero__text {
            flex: 1;
            max-width: 520px;
          }

          .hero__image-wrap {
            flex-shrink: 0;
          }
        }
      `}</style>
    </section>
  )
}
