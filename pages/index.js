/**
 * index.js
 *
 * This is your homepage. It assembles all the sections together.
 *
 * The order of components here is the order they appear on the page.
 * To reorder sections: move the component lines up or down.
 * To remove a section: either delete the line here, or set
 *   enabled: false in config.js (config.js method is preferred).
 *
 * You do not need to edit this file unless you want to reorder sections.
 */

import Meta    from '../components/Meta'
import Hero    from '../components/Hero'
import Music   from '../components/Music'
import Bio     from '../components/Bio'
import Press   from '../components/Press'
import Merch   from '../components/Merch'
import Contact from '../components/Contact'
import Footer  from '../components/Footer'

export default function Home() {
  return (
    <>
      {/* SEO and metadata */}
      <Meta />

      {/* Page content */}
      <main>
        <Hero />
        <Music />
        <Bio />
        <Press />
        <Merch />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
