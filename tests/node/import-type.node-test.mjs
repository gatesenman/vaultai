import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCsvImport } from '../../src/shared/import-passwords.ts';

test('通用 CSV 的 type 列不再导致行被静默丢弃', () => {
  const csv = 'title,username,password,type\nGitHub,al,pw1,website\nBank,bo,pw2,finance\n';
  const r = parseCsvImport(csv, 'export.csv');
  assert.equal(r.rows.length, 2);
  assert.deepEqual(r.rows.map((x) => x.title), ['GitHub', 'Bank']);
});
test('Bitwarden：只导入 login，并给出跳过数量警告', () => {
  const csv = 'folder,favorite,type,name,notes,fields,reprompt,login_uri,login_username,login_password,login_totp\n'
    + ',,login,Site,,,0,https://s.com,u,p,\n'
    + ',,note,SecretNote,txt,,0,,,,\n'
    + ',,card,Visa,,,0,,,,\n';
  const r = parseCsvImport(csv, 'bitwarden_export.csv');
  assert.equal(r.format, 'bitwarden-csv');
  assert.equal(r.rows.length, 1);
  assert.equal(r.rows[0].title, 'Site');
  assert.ok(r.warnings.some((w) => /Skipped 2 non-login/.test(w)), JSON.stringify(r.warnings));
});
test('无表头 Password Depot 仍带原有警告', () => {
  const r = parseCsvImport('Site;1;pw;;;user;https://x.com;;;;;;\n', 'pd.csv');
  assert.equal(r.format, 'password-depot-csv');
  assert.ok(r.warnings.some((w) => /No header row/.test(w)));
  assert.equal(r.rows.length, 1);
});
