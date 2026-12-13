import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const asset = (name) => readFileSync(new URL(`../public/${name}`, import.meta.url));

test("brand exports share one drawing across surfaces and respect motion preferences", () => {
  const paths = (svg) => Array.from(svg.matchAll(/ d="([^"]+)"/g), (match) => match[1]);
  const symbol = paths(asset("brand/symbol-light.svg").toString());
  assert.equal(symbol.length, 3);
  assert.equal(symbol[0], symbol[2]);
  for (const surface of ["light", "dark"]) {
    for (const variant of ["symbol", "animated", "monochrome", "wordmark"]) {
      const svg = asset(`brand/${variant}-${surface}.svg`).toString();
      assert.deepEqual(paths(svg), variant === "monochrome" ? symbol.slice(0, 2) : symbol);
      if (variant === "animated") {
        assert.match(svg, /prefers-reduced-motion:\s*no-preference/);
        assert.match(svg, /3\.6s/);
      } else {
        assert.doesNotMatch(svg, /@keyframes/);
      }
    }
  }
});

test("metadata points to correctly sized brand assets", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.ok(html.includes('href="/favicon.svg"'));
  assert.match(asset("favicon.svg").toString(), /prefers-color-scheme:\s*dark/);
  for (const [file, width, height] of [
    ["favicon.png", 32, 32],
    ["apple-touch-icon.png", 180, 180],
    ["brand/axiomresearch-social.png", 1200, 630],
  ]) {
    const png = asset(file);
    assert.equal(png.readUInt32BE(16), width);
    assert.equal(png.readUInt32BE(20), height);
    assert.ok(html.includes(`/${file}`));
  }
});
