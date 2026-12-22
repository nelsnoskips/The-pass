# Orravan live-site refresh (preview)

A visual refresh of the current orravan.ai (WordPress) homepage: same sections, order, copy and links, with a modern look. Built with Astro 7 and Tailwind CSS 4, static output.

Build and publish to the studio deploy preview:

    cd orravan-refresh && npm install && npx astro build
    rm -rf ../public/orravan-refresh && cp -r dist ../public/orravan-refresh

Inner pages are placeholders until the homepage direction is approved; the live inner pages were unreachable when this was built (Dec 22, 2026).
