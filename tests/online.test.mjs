import test from 'node:test';
import assert from 'node:assert/strict';
import { checkNick, record, weekOf } from '../src/record.mjs';
import { parseConfig } from '../src/config.mjs';

test('한 주는 월요일에 시작한다', () => {
  assert.equal(weekOf(new Date(2026, 11, 31)), '2026-12-28'); // 목
  assert.equal(weekOf(new Date(2027, 0, 3)), '2026-12-28'); // 일
  assert.equal(weekOf(new Date(2027, 0, 4)), '2027-01-04'); // 월
});
test('별명', () => {
  assert.equal(checkNick('  불꽃  이 ').nick, '불꽃 이');
  assert.equal(checkNick('Q6').nick, 'Q6');
  for (const bad of ['', '열한글자가넘는별명입니다', '<b>', '01012345678', '씨 발', 'f.u.c.k', '병1신']) assert.ok(checkNick(bad).err, bad);
});
test('기록에서 이번 주만 랭킹에 센다', () => {
  const hs = { '2026-12-27': { n: 9, p: 9, a: 810, t: 900, s: 9 }, '2026-12-28': { n: 2, p: 2, a: 190, t: 160, s: 1 }, '2026-12-30': { n: 20, p: 20, a: 1960, t: 1600, s: 15 }, '2026-12-31': { n: 3, p: 0, a: 60, t: 900, s: 0 }, '2099-01-01': { n: 1, p: 1, a: 99, t: 1, s: 1 } };
  const r = record({ hs, rk: 3, lf: 1, days: ['a', 'b'] }, 2, 5, new Date(2026, 11, 31));
  assert.deepEqual([r.week, r.wd, r.ws, r.total], ['2026-12-28', 2, 11, 2]); // 막 누른 31일은 빼고, 별은 하루 10개까지
  assert.deepEqual(r.days['2026-12-28'], { n: 2, a: 95, t: 80, s: 1 });
  assert.ok(!('2099-01-01' in r.days));
});
test('Firebase 설정은 어떤 모양이어도 읽는다', () => {
  const want = { apiKey: 'k', projectId: 'p', appId: '1:2:web:3' };
  assert.deepEqual(parseConfig('const firebaseConfig = {\n apiKey: "k",\n projectId: "p",\n appId: "1:2:web:3"\n};'), want);
  assert.deepEqual(parseConfig(JSON.stringify(want)), want);
  assert.equal(parseConfig('{"apiKey":"k"}'), null); assert.equal(parseConfig(''), null);
});
