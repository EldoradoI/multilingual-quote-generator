const test = require('node:test');
const assert = require('node:assert/strict');
const { content, nextQuote } = require('./app.js');

test('each language has unique quotes and interface labels', () => {
  for (const language of ['uk', 'en', 'pl']) {
    const entry = content[language];
    assert.ok(entry.quotes.length > 1);
    assert.equal(new Set(entry.quotes).size, entry.quotes.length);
    for (const label of ['title', 'eyebrow', 'language', 'next', 'copy', 'copied', 'copyError']) {
      assert.ok(entry[label]);
    }
  }
});

test('translations have matching quote counts', () => {
  assert.equal(content.uk.quotes.length, content.en.quotes.length);
  assert.equal(content.uk.quotes.length, content.pl.quotes.length);
});

test('next quote stays in the selected language without immediate repetition', () => {
  for (const language of ['uk', 'en', 'pl']) {
    for (const current of content[language].quotes) {
      for (const value of [0, 0.5, 0.999]) {
        const next = nextQuote(language, current, () => value);
        assert.ok(content[language].quotes.includes(next));
        assert.notEqual(next, current);
      }
    }
  }
});

test('unsupported languages are rejected', () => {
  assert.throws(() => nextQuote('xx', ''), RangeError);
});

