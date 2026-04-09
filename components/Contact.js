/**
 * Contact.js
 *
 * Booking, press, and general inquiries section.
 * Displays email links — no form, no backend required.
 *
 * Content is controlled by config.js → contact
 * To disable this section: set contact.enabled = false in config.js
 */

import config from '../config'

export default function Contact() {

  if (!config.contact.enabled) return null

  const { heading, description, email, bookingEmail, bookingLabel } = config.contact

  return (
    <section className="section" id="contact">
      <div className="container">

        <p className="section__heading">{heading}</p>

        <div className="contact__inner stack">
          <p className="contact__description">{description}</p>

          <div className="contact__links">
            {/* General contact email */}
            <a href={`mailto:${email}`} className="contact__link">
              <span className="contact__link-label">General</span>
              <span className="contact__link-email">{email}</span>
            </a>

            {/* Booking email — only shows if set in config */}
            {bookingEmail && (
              <a href={`mailto:${bookingEmail}`} className="contact__link">
                <span className="contact__link-label">{bookingLabel || 'Booking'}</span>
                <span className="contact__link-email">{bookingEmail}</span>
              </a>
            )}
          </div>
        </div>

      </div>

      <style jsx>{`
        .contact__description {
          color: var(--color-muted);
          font-size: 1.05rem;
          max-width: 55ch;
        }

        .contact__links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact__link {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          text-decoration: none;
          padding: 1rem;
          border: 1px solid var(--color-border);
          border-radius: 4px;
          transition: border-color 0.2s ease;
          max-width: 400px;
        }

        .contact__link:hover {
          border-color: var(--color-accent);
          opacity: 1;
        }

        .contact__link-label {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-muted);
        }

        .contact__link-email {
          font-size: 1rem;
          color: var(--color-accent);
          font-family: var(--font-mono);
        }
      `}</style>
    </section>
  )
}
