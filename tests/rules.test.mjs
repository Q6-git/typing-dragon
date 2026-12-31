import test, { before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, getDocs, deleteDoc, collection, query, orderBy, limit, serverTimestamp, Timestamp } from 'firebase/firestore';
let env, kid, other, boss, anon;
const W = 'weeks/2026-12-28/p/', at = () => serverTimestamp();
const week = (o = {}) => ({ uid: 'kid', name: '불꽃이', rk: 3, lf: 1, wd: 2, ws: 5, sc: 2005, at: at(), ...o });
const hall = (o = {}) => ({ uid: 'kid', name: '불꽃이', rk: 3, lf: 1, total: 4, sc: 103, at: at(), ...o });
const usage = (o = {}) => ({ uid: 'kid', name: '불꽃이', rk: 3, lf: 1, isle: 2, lv: 5, total: 4, days: { '2026-12-28': { n: 1, a: 90, t: 80, s: 1 } }, at: at(), ...o });
before(async () => { env = await initializeTestEnvironment({ projectId: 'demo-typing', firestore: { rules: readFileSync('firestore.rules', 'utf8') } }); });
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled((c) => setDoc(doc(c.firestore(), 'admins/boss'), {}));
  [kid, other, boss] = ['kid', 'other', 'boss'].map((u) => env.authenticatedContext(u).firestore()); anon = env.unauthenticatedContext().firestore();
});
test('자기 기록은 올리고 고치고 지울 수 있다', async () => {
  for (const [p, f] of [[W, week], ['hall/', hall], ['usage/', usage]]) { await assertSucceeds(setDoc(doc(kid, p + 'kid_kid'), f())); await assertSucceeds(setDoc(doc(kid, p + 'kid_kid'), f({ name: '새별명' }))); await assertSucceeds(deleteDoc(doc(kid, p + 'kid_kid'))); }
});
test('없는 자기 기록을 지워도 된다 (랭킹에서 빠지기)', async () => { await assertSucceeds(deleteDoc(doc(kid, W + 'kid_kid'))); });
test('남의 문서와 로그인 안 한 쓰기는 막는다', async () => {
  await assertFails(setDoc(doc(other, W + 'kid_kid'), week())); await assertFails(setDoc(doc(other, W + 'kid_kid'), week({ uid: 'other' })));
  await assertFails(setDoc(doc(anon, 'hall/kid_kid'), hall())); await assertFails(setDoc(doc(kid, 'hall/kid'), hall())); await assertFails(setDoc(doc(kid, 'hall/kid_KID!'), hall()));
  await assertSucceeds(setDoc(doc(kid, 'hall/kid_kid'), hall())); await assertFails(deleteDoc(doc(other, 'hall/kid_kid')));
});
test('말이 안 되는 값은 막는다', async () => {
  for (const o of [{ wd: 8, sc: 8005 }, { ws: 71, sc: 2071 }, { sc: 9999 }, { rk: 50 }, { lf: 0 }, { name: '' }, { name: '열한글자가넘는별명이다' }, { name: '<b>' }, { extra: 1 }, { at: Timestamp.fromMillis(1) }, { wd: '2' }]) await assertFails(setDoc(doc(kid, W + 'kid_kid'), week(o)));
  await assertFails(setDoc(doc(kid, 'weeks/abc/p/kid_kid'), week())); await assertFails(setDoc(doc(kid, 'hall/kid_kid'), hall({ sc: 999 })));
  await assertFails(setDoc(doc(kid, 'usage/kid_kid'), usage({ days: Object.fromEntries(Array.from({ length: 29 }, (_, i) => ['d' + i, 1])) })));
});
test('랭킹은 누구나, 사용 기록은 관리자만 읽는다', async () => {
  await setDoc(doc(kid, W + 'kid_kid'), week()); await setDoc(doc(kid, 'usage/kid_kid'), usage());
  await assertSucceeds(getDocs(query(collection(anon, 'weeks/2026-12-28/p'), orderBy('sc', 'desc'), limit(30))));
  await assertFails(getDoc(doc(anon, 'usage/kid_kid'))); await assertFails(getDoc(doc(other, 'usage/kid_kid'))); await assertFails(getDocs(collection(other, 'usage')));
  await assertSucceeds(getDocs(query(collection(boss, 'usage'), orderBy('at', 'desc'), limit(200))));
});
test('관리자는 스스로 될 수 없다', async () => { await assertFails(setDoc(doc(kid, 'admins/kid'), {})); await assertSucceeds(getDoc(doc(kid, 'admins/kid'))); await assertFails(getDoc(doc(kid, 'admins/boss'))); });
test('숨긴 사람은 다시 올릴 수 없다', async () => {
  await setDoc(doc(kid, 'hall/kid_kid'), hall()); await assertFails(setDoc(doc(kid, 'ban/other_kid'), {}));
  await assertSucceeds(setDoc(doc(boss, 'ban/kid_kid'), { at: at() })); await assertSucceeds(deleteDoc(doc(boss, 'hall/kid_kid'))); await assertFails(setDoc(doc(kid, 'hall/kid_kid'), hall()));
});
test('의견은 누구나 보내고 관리자만 읽는다', async () => {
  const f = (o = {}) => ({ uid: 'kid', kind: 'bug', text: '글자가 안 나와요', info: '1생', at: at(), ...o });
  await assertSucceeds(setDoc(doc(kid, 'feedback/a'), f())); await assertFails(setDoc(doc(kid, 'feedback/a'), f({ text: '고치기' })));
  for (const o of [{ uid: 'other' }, { kind: 'x' }, { text: '' }, { text: 'ㄱ'.repeat(501) }, { extra: 1 }]) await assertFails(setDoc(doc(kid, 'feedback/b'), f(o)));
  await assertFails(setDoc(doc(anon, 'feedback/c'), f())); await assertFails(getDoc(doc(kid, 'feedback/a'))); await assertSucceeds(getDoc(doc(boss, 'feedback/a'))); await assertSucceeds(deleteDoc(doc(boss, 'feedback/a')));
});
test('그 밖의 곳에는 쓸 수 없다', async () => { await assertFails(setDoc(doc(kid, 'x/y'), {})); });
