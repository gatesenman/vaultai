import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeOptions, normalizePrefs, generate, LIMITS } from '../../src/shared/generator.ts';

test('空字符串 / null / 布尔 长度回落到默认值（原先被钳到最小 8 位）', () => {
  for (const bad of ['', '   ', null, undefined, true, false]) {
    assert.equal(normalizeOptions({ length: bad }).length, LIMITS.password.def, String(bad));
  }
  assert.equal(generate({ length: '' }).value.length, LIMITS.password.def);
});
test('PIN 与词数同样遵循默认值', () => {
  assert.equal(normalizeOptions({ mode: 'pin', length: '' }).length, LIMITS.pin.def);
  assert.equal(normalizeOptions({ mode: 'passphrase', words: null }).words, LIMITS.words.def);
  assert.equal(normalizePrefs({ pinLength: '' }).pinLength, LIMITS.pin.def);
});
test('数值与数字字符串仍按范围钳制', () => {
  assert.equal(normalizeOptions({ length: 2 }).length, LIMITS.password.min);
  assert.equal(normalizeOptions({ length: 9999 }).length, LIMITS.password.max);
  assert.equal(normalizeOptions({ length: '32' }).length, 32);
  assert.equal(normalizeOptions({ length: 'abc' }).length, LIMITS.password.def);
});
test('生成结果满足类别要求', () => {
  const r = generate({ length: 24, minDigits: 3, minSymbols: 2 });
  assert.equal(r.value.length, 24);
  assert.ok((r.value.match(/\d/g) || []).length >= 3);
});
