import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCsvImport, splitCsvRecords } from '../../src/shared/import-passwords.ts';

test('引号内换行的备注属于同一条记录（原先被拆成幻影行）', () => {
  const csv = 'name,url,username,password,note\n"Site A","https://a.com","bob","p1","line1\nline2"\nB,https://b.com,al,p2,\n';
  const r = parseCsvImport(csv, 'chrome.csv');
  assert.equal(r.rows.length, 2);
  assert.equal(r.rows[0].notes, 'line1\nline2');
  assert.equal(r.rows[0].password, 'p1');
  assert.equal(r.rows[1].title, 'B');
});
test('CRLF 与引号内转义引号', () => {
  const csv = 'name,url,username,password,note\r\n"A ""q""","https://a.com","u","pw","x\r\ny"\r\n';
  const r = parseCsvImport(csv, 'chrome.csv');
  assert.equal(r.rows.length, 1);
  assert.equal(r.rows[0].title, 'A "q"');
  assert.equal(r.rows[0].notes, 'x\ny');
});
test('splitCsvRecords：末尾空行被忽略，空中间行保留', () => {
  assert.deepEqual(splitCsvRecords('a,b\n\nc,d\n'), ['a,b', '', 'c,d']);
  assert.deepEqual(splitCsvRecords('"a\nb",c'), ['"a\nb",c']);
});
test('普通 CSV 行为不变', () => {
  const r = parseCsvImport('name,url,username,password\nX,https://x.com,u,p\n', 'chrome.csv');
  assert.equal(r.format, 'chrome-csv');
  assert.equal(r.rows.length, 1);
});
