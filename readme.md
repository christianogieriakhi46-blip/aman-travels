# AMAN Travel & Book

Open `index.html` in a browser (or use Live Server in VS Code). No build step.

## Files
- `index.html`: header, footer and the empty `<main id="app">` that pages render into
- `style.css`: all styling, colours are variables in `:root`
- `script.js`: photo paths (`IMG`), data lists, one function per page (`V`), routing and clicks
- `images/`: photos grouped by use. `unused/` holds photos left out because they look AI-generated

## Add or change a photo
1. Put the file in `images/destinations/`, `images/hotels/` or `images/activities/`.
2. Add a line to `IMG` in `script.js`, e.g. `"lagos": "images/destinations/lagos.jpg"`.
3. Put that key at the end of the item in `D`, `H`, `A` or `P`, e.g. `["Lagos","Nigeria","City",4.7,90000,"#e4a24c,#2c6b5b","lagos"]`.

Photos are for practice. Swap in Unsplash or Pexels images before publishing.
