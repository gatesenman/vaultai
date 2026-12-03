import test from 'node:test';
import assert from 'node:assert/strict';
import { parseTotpInput, generateTotp, canonicalizeTotpSecret } from '../../src/shared/totp.ts';

const RFC = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ'; // "12345678901234567890"

test('RFC 6238 SHA1 测试向量（T=59 → 287082）', () => {
  assert.equal(generateTotp({ secret: RFC, at: 59, digits: 6 }).code, '287082');
});
test('带空格/连字符/小写/等号填充的密钥被规范化', () => {
  assert.equal(canonicalizeTotpSecret('gezd gnbv-gy3t qojq gezd gnbv gy3t qojq=='), RFC);
});
test('含非法字符（0 1 8 9 或标点）的密钥被拒绝，而不是静默丢字符', () => {
  assert.throws(() => parseTotpInput('GEZDGNBV1GY3TQOJQ'), /Invalid Base32/);
  assert.throws(() => parseTotpInput('ABCD0EFG'), /Invalid Base32/);
  assert.throws(() => parseTotpInput('ABCD!EFG'), /Invalid Base32/);
});
test('空输入仍报 required', () => {
  assert.throws(() => parseTotpInput('  '), /required/);
});
