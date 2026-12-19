import test from 'node:test';
import assert from 'node:assert/strict';
import { pixelPictures, pixelKey, pixelLevels } from '../src/topics/pixel-pictures.js';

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

test('pixel pictures come in Easy, Medium and Hard, harder ones bigger with more colours (owner, 19 Dec 2026)', () => {
  assert.deepEqual(pixelLevels.map(l => l.id), ['easy', 'medium', 'hard']);
  const at = id => pixelPictures.filter(p => p.level === id);
  for (const p of pixelPictures) assert.ok(pixelLevels.some(l => l.id === p.level), `${p.id} has no level`);
  assert.ok(at('easy').length >= 6, 'six easy pictures');
  assert.ok(at('medium').length >= 3 && at('hard').length >= 3, 'three medium and three hard pictures');
  const squares = p => p.rows.length * p.rows[0].length, colours = p => Object.keys(p.key).length;
  const most = (list, f) => Math.max(...list.map(f)), least = (list, f) => Math.min(...list.map(f));
  assert.ok(most(at('easy'), colours) <= 6, 'easy pictures use at most six colours');
  assert.ok(least(at('medium'), squares) > most(at('easy'), squares) && least(at('hard'), squares) > most(at('medium'), squares), 'each level has bigger grids');
  assert.ok(least(at('medium'), colours) >= 7 && least(at('hard'), colours) >= 9, 'medium has 7+ colours, hard 9+');
});

test('the Colour by number printables match the pixel pictures (re-run scripts/create-pixel-sheets.py)', async () => {
  const { pixelSheetsPack } = await import('../src/topics/pixel-sheets.js');
  assert.deepEqual(pixelSheetsPack.pictures, pixelPictures.map(p => p.name));
  assert.equal(pixelSheetsPack.pageCount, pixelPictures.length);
});
