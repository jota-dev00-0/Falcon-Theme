import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const readJson = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const manifest = readJson('package.json');
const luminance = hex => {
  const rgb = hex.match(/[\da-f]{2}/gi).map(c => parseInt(c, 16) / 255)
    .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
};
const contrast = (a, b) => {
  const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (hi + 0.05) / (lo + 0.05);
};
assert.equal(manifest.contributes.themes.length, 2);
for (const entry of manifest.contributes.themes) {
  const t = readJson(entry.path.replace(/^\.\//, ''));
  assert.equal(t.name, entry.label);
  assert.equal(t.type, entry.uiTheme === 'vs-dark' ? 'dark' : 'light');
  assert.ok(t.tokenColors.length && t.semanticTokenColors);
  for (const color of Object.values(t.colors)) assert.match(color, /^#[\da-f]{6}([\da-f]{2})?$/i);
  for (const [fg, bg] of [
    ['editor.foreground', 'editor.background'],
    ['terminal.foreground', 'terminal.background'],
    ['sideBar.foreground', 'sideBar.background'],
    ['titleBar.activeForeground', 'titleBar.activeBackground'],
    ['button.foreground', 'button.background'],
    ['editorLineNumber.foreground', 'editor.background']
  ]) {
    const ratio = contrast(t.colors[fg], t.colors[bg]);
    assert.ok(ratio >= 4.5, entry.label + ' ' + fg + ' contrast ' + ratio.toFixed(2));
  }
  for (const token of t.tokenColors) {
    const ratio = contrast(token.settings.foreground, t.colors['editor.background']);
    assert.ok(ratio >= 4.5, entry.label + ' ' + token.name + ' contrast ' + ratio.toFixed(2));
  }
  console.log(entry.label + ' validated');
}
