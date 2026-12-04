import test from 'node:test';
import assert from 'node:assert/strict';
import { pixelPictures, pixelKey } from '../src/topics/pixel-pictures.js';

test('every pixel picture is a clean grid with a key for each letter', () => {
  const ids = new Set();
  for (const p of pixelPictures) {
    assert.ok(!ids.has(p.id), `${p.id} is listed twice`); ids.add(p.id);
    const width = p.rows[0].length;
    p.rows.forEach((row, y) => assert.equal(row.length, width, `${p.id} row ${y + 1} is ${row.length} wide, not ${width}`));
    const used = new Set(p.rows.join('').replaceAll('.', ''));
    assert.deepEqual([...used].sort(), Object.keys(p.key).sort(), `${p.id}: key letters and grid letters differ`);
    for (const [, colour] of pixelKey(p)) assert.match(colour, /^#[0-9a-f]{6}$/);
  }
  assert.ok(pixelPictures.length >= 5);
});

test('the Colour by number printables match the pixel pictures (re-run scripts/create-pixel-sheets.py)', async () => {
  const { pixelSheetsPack } = await import('../src/topics/pixel-sheets.js');
  assert.deepEqual(pixelSheetsPack.pictures, pixelPictures.map(p => p.name));
  assert.equal(pixelSheetsPack.pageCount, pixelPictures.length);
});
