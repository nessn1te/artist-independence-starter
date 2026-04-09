/**
 * Footer.js
 *
 * Site footer — social links, credit line, and copyright year.
 *
 * Content is controlled by config.js → social and footer
 * Social links with href: null are automatically hidden.
 */

import config from '../config'

// SVG icons for each social platform
// These are simple, accessible inline SVGs — no icon library needed
const icons = {
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  ),
  tiktok: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.84 4.84 0 01-1.01-.07z"/>
    </svg>
  ),
  spotify: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.622.622 0 01-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.622.622 0 11-.277-1.215c3.809-.87 7.076-.496 9.713 1.115a.622.622 0 01.206.857zm1.223-2.722a.779.779 0 01-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.779.779 0 01-.973-.519.779.779 0 01.519-.972c3.632-1.102 8.147-.568 11.234 1.328a.779.779 0 01.257 1.072zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71a.935.935 0 11-.543-1.79c3.532-1.072 9.404-.865 13.115 1.338a.935.935 0 01-.955 1.609z"/>
    </svg>
  ),
  bandcamp: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 18.75l7.437-13.5H24l-7.438 13.5z"/>
    </svg>
  ),
  youtube: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
    </svg>
  ),
}

export default function Footer() {

  const { credit, showYear } = config.footer
  const currentYear = new Date().getFullYear()

  // Filter out social links where href is null
  const activeSocialLinks = config.social.filter(link => link.href !== null)

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">

          {/* Social links */}
          {activeSocialLinks.length > 0 && (
            <nav className="footer__social" aria-label="Social media links">
              {activeSocialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  {icons[link.icon] || link.label}
                </a>
              ))}
            </nav>
          )}

          {/* Credit line */}
          <p className="footer__credit">
            {showYear && `© ${currentYear} `}
            {config.hero.name}
            {credit && (
              <span className="footer__kit-credit"> · {credit}</span>
            )}
          </p>

        </div>
      </div>

      <style jsx>{`
        .footer {
          padding: 3rem 0;
          border-top: 1px solid var(--color-border);
          margin-top: 2rem;
        }

        .footer__inner {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.5rem;
        }

        .footer__social {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .footer__social-link {
          color: var(--color-muted);
          transition: color 0.2s ease;
          display: flex;
          align-items: center;
        }

        .footer__social-link:hover {
          color: var(--color-accent);
          opacity: 1;
        }

        .footer__credit {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--color-muted);
          letter-spacing: 0.05em;
          max-width: none;
        }

        .footer__kit-credit {
          opacity: 0.5;
        }

        @media (min-width: 480px) {
          .footer__inner {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }
      `}</style>
    </footer>
  )
}
