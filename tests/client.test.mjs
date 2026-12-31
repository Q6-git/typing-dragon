// 게임이 실제로 쓰는 온라인 코드를 에뮬레이터에 붙여 본다: 참여, 랭킹, 의견, 빠지기
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { readFileSync } from 'node:fs';
import { collection, getDocs } from 'firebase/firestore';
test('참여하고, 랭킹에 나오고, 의견을 보내고, 빠진다', async () => {
  const env = await initializeTestEnvironment({ projectId: 'demo-typing', firestore: { rules: readFileSync('firestore.rules', 'utf8') } });
  await env.clearFirestore();
  const count = async (c) => { let n; await env.withSecurityRulesDisabled(async (x) => { n = (await getDocs(collection(x.firestore(), c))).size; }); return n; };
  const store = {};
  globalThis.window = Object.assign(new EventTarget(), {}); globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
  await build({ entryPoints: ['src/online.js'], outfile: 'node_modules/.tmp/online.mjs', bundle: true, format: 'esm', platform: 'node', packages: 'external', define: { __CONFIG__: JSON.stringify({ apiKey: 'demo', projectId: 'demo-typing', appId: 'demo' }), __EMULATOR__: 'true', __VERSION__: '"test"' } });
  await import('../node_modules/.tmp/online.mjs');
  const O = window.ONLINE, d = new Date(), key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const S = { net: {}, rk: 8, lf: 2, days: [key], hs: { [key]: { n: 3, p: 3, a: 280, t: 300, s: 2 } } };
  assert.deepEqual(await O.top('week', 'kid'), []); // 참여 전에도 볼 수 있다
  assert.equal(await O.push('kid', S, 4, 10), false); assert.equal(await count('usage'), 0); // 참여 안 하면 올리지 않는다
  S.net = { on: 1, nick: '불꽃이' };
  assert.equal(await O.push('kid', S, 4, 10), true); assert.equal(await O.push('kid', S, 4, 10), false);
  let r = await O.top('week', 'kid'); assert.deepEqual([r.length, r[0].me, r[0].name, r[0].wd, r[0].ws, r[0].no], [1, true, '불꽃이', 1, 2, 1]);
  r = await O.top('hall', 'kid'); assert.equal(r[0].sc, 208);
  await O.report('bug', '글자가 안 나와요', '2생 준위'); assert.equal(await count('feedback'), 1);
  await O.leave('kid', S.days); assert.deepEqual([await count('usage'), await count('hall'), (await O.top('week', 'kid')).length], [0, 0, 0]);
  await env.cleanup(); setTimeout(() => process.exit(0), 300).unref?.();
});
