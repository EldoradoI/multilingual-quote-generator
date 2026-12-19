# Multilingual Quote Generator

A lightweight, dependency-free quote generator in English, Polish and Ukrainian. The interface and quotes change with the selected language. New quotes do not immediately repeat. A copy button copies the current quote when the browser permits clipboard access.

## Run

Open `index.html` in a browser. Clipboard access may require serving the files from localhost or HTTPS.

For example, with Python installed, run `python -m http.server 8000` in this directory and open http://localhost:8000.

## Tests

With Node.js 18 or newer, run `node --test app.test.js`.

## Files

- `index.html` — page and language selector
- `style.css` — responsive styling
- `app.js` — translations, quotes and interface behavior
- `app.test.js` — automated tests

## Add a quote

Add corresponding entries to the `quotes` arrays for `uk`, `en` and `pl` in `app.js`. Keep the arrays in the same order so switching languages preserves the current quote's meaning.

