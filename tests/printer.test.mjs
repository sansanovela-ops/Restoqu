// Uji encoder printer (tanpa perangkat): node --test tests/printer.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { ascii, wrap, row, encode, toText, cols, testDoc } from '../src/printer/printer.js';

test('teks dibersihkan menjadi ASCII yang bisa dicetak printer thermal', () => {
  assert.equal(ascii('2× Nasi Goreng 🍛 — pedas…'), '2x Nasi Goreng - pedas...');
  assert.equal(ascii('Café'), 'Cafe');
  assert.equal(ascii('a\u0000b'), 'ab');
});

test('baris dibungkus sesuai lebar kertas', () => {
  for (const l of wrap('Nasi goreng spesial dengan telur mata sapi dan kerupuk udang', 32)) assert.ok(l.length <= 32, l);
  assert.deepEqual(wrap('ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJ', 32), ['ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEF', 'GHIJ']);
});

test('baris kiri-kanan rata dan tidak melebihi lebar (58mm & 80mm)', () => {
  for (const w of [32, 48]) {
    const lines = row('1x Nasi Goreng Spesial Pedas Level Tiga Extra', '28.000', w);
    for (const l of lines) assert.ok(l.length <= w, `${l.length} > ${w}`);
    assert.ok(lines.at(-1).endsWith('28.000'));
    assert.equal(lines.at(-1).length, w);
  }
  assert.equal(cols(58), 32);
  assert.equal(cols(80), 48);
});

test('perintah ESC/POS: init, teks, potong kertas, salinan', () => {
  const doc = testDoc({ name: 'RESTOQU', address: 'Jl. Mawar 1', phone: '0812' }, 58);
  const b = encode(doc, { paper: 58, cut: true, copies: 1 });
  assert.deepEqual([...b.slice(0, 2)], [0x1b, 0x40], 'diawali ESC @');
  const s = Buffer.from(b).toString('latin1');
  assert.ok(s.includes('TES PRINTER'));
  assert.ok(s.includes('\x1dVB\x00'), 'ada perintah potong');
  assert.ok(![...b].some((x) => x > 0x7f), 'hanya byte ASCII + perintah');
  const noCut = Buffer.from(encode(doc, { cut: false })).toString('latin1');
  assert.ok(!noCut.includes('\x1dVB\x00'), 'tanpa potong bila dimatikan');
  const two = Buffer.from(encode(doc, { copies: 2 })).toString('latin1');
  assert.equal(two.split('\x1b@').length - 1, 2, 'dua salinan = dua kali init');
});

test('pratinjau teks tiap baris pas lebar kertas', () => {
  for (const p of [58, 80]) for (const l of toText(testDoc({ name: 'RESTOQU' }, p), p).split('\n')) assert.ok(l.length <= cols(p), l);
});
