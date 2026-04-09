/**
 * Music.js
 *
 * Displays embedded music players from Spotify, Bandcamp, SoundCloud, etc.
 *
 * Content is controlled by config.js → music
 * To disable this section: set music.enabled = false in config.js
 *
 * TO ADD AN EMBED:
 * 1. Go to Spotify / Bandcamp / SoundCloud
 * 2. Find the share or embed option for your release
 * 3. Copy the embed URL (the src= part, not the full iframe code)
 * 4. Add it to the embeds array in config.js
 */

import config from '../config'

export default function Music() {

  if (!config.music.enabled) return null

  const { heading, embeds } = config.music

  return (
    <section className="section">
      <div className="container">

        <p className="section__heading">{heading}</p>

        <div className="music__embeds">
          {embeds.map((embed, index) => (
            <div key={index} className="music__embed">
              {/* Accessible label for screen readers */}
              <p className="music__label">{embed.label}</p>
              <iframe
                src={embed.src}
                height={embed.height || 352}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title={embed.label}
              />
            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        .music__embeds {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .music__label {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--color-muted);
          margin-bottom: 0.75rem;
          letter-spacing: 0.05em;
        }
      `}</style>
    </section>
  )
}
