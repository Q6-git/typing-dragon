// 주간 랭킹과 사용 기록. 참여하겠다고 한 사람만 익명 로그인해서 올린다. Firebase 코드는 필요할 때만 불러온다.
import { record, checkNick, weekOf } from './record.mjs';
const CONFIG = __CONFIG__;
let ctx = null;
const connect = () => {
  ctx ??= (async () => {
    const { auth, fs, connect: c } = await import('./fb.mjs');
    const { a, db } = c(CONFIG, __EMULATOR__);
    await a.authStateReady();
    return { fs, db, uid: () => a.currentUser?.uid ?? '', login: async () => (a.currentUser ?? (await auth.signInAnonymously(a)).user).uid };
  })();
  ctx.catch(() => (ctx = null));
  return ctx;
};
const limit = (p, ms = 12000) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
const id = (uid, pid) => `${uid}_${pid}`;
const sent = {};

async function push(pid, S, isle, level) {
  if (!S.net?.on) return false;
  const r = record(S, isle, level), key = JSON.stringify([r, S.net.nick]);
  if (sent[pid] === key) return false;
  const { fs, db, login } = await connect(), uid = await login(), me = id(uid, pid), at = fs.serverTimestamp(), base = { uid, name: S.net.nick, rk: r.rk, lf: r.lf };
  const b = fs.writeBatch(db);
  b.set(fs.doc(db, 'usage', me), { ...base, isle: r.isle, lv: r.lv, total: r.total, days: r.days, at });
  b.set(fs.doc(db, 'hall', me), { ...base, total: r.total, sc: r.lf * 100 + r.rk, at });
  if (r.wd > 0) b.set(fs.doc(db, 'weeks', r.week, 'p', me), { ...base, wd: r.wd, ws: r.ws, sc: r.wd * 1000 + r.ws, at });
  await b.commit();
  sent[pid] = key;
  return true;
}
/** kind: 'week' 이번 주, 'hall' 계급 */
async function top(kind, pid, n = 30) {
  const { fs, db, uid } = await connect(), me = uid() ? id(uid(), pid) : '';
  const col = kind === 'week' ? fs.collection(db, 'weeks', weekOf(new Date()), 'p') : fs.collection(db, 'hall');
  const [list, mine] = await Promise.all([fs.getDocs(fs.query(col, fs.orderBy('sc', 'desc'), fs.limit(n))), me ? fs.getDoc(fs.doc(col, me)) : null]);
  const row = (d) => { const v = d.data(); return { me: d.id === me, name: String(v.name), rk: +v.rk || 0, lf: +v.lf || 1, wd: +v.wd || 0, ws: +v.ws || 0, total: +v.total || 0, sc: +v.sc || 0 }; };
  const rows = list.docs.map(row); let p = 0;
  rows.forEach((r, i) => { if (!i || r.sc !== rows[i - 1].sc) p = i + 1; r.no = p; });
  if (mine?.exists() && !rows.some((r) => r.me)) { const r = row(mine); r.no = (await fs.getCount(fs.query(col, fs.where('sc', '>', r.sc)))).data().count + 1; rows.push(r); }
  return rows;
}
/** 연습한 날이 든 모든 주에서 지운다 */
async function leave(pid, days = []) {
  const { fs, db, login } = await connect(), me = id(await login(), pid), b = fs.writeBatch(db);
  b.delete(fs.doc(db, 'usage', me)); b.delete(fs.doc(db, 'hall', me));
  const weeks = new Set([new Date(), ...days.map((d) => new Date(d + 'T12:00'))].filter((d) => !isNaN(d)).map(weekOf));
  for (const w of [...weeks].sort().slice(-400)) b.delete(fs.doc(db, 'weeks', w, 'p', me));
  await b.commit(); delete sent[pid];
}
/** 버그 신고와 의견. 랭킹에 참여하지 않아도 보낼 수 있다. 하루 세 번까지 */
async function report(kind, text, info) {
  const key = 'dragon-typing-sent', day = new Date().toDateString();
  let n = 0; try { const v = JSON.parse(localStorage.getItem(key) || '{}'); n = v.day === day ? v.n : 0; } catch { /* 처음 */ }
  if (n >= 3) throw new Error('many');
  const { fs, db, login } = await connect(), uid = await login();
  await fs.addDoc(fs.collection(db, 'feedback'), { uid, kind, text: text.trim().slice(0, 500), info: `${info} · ${__VERSION__} · ${navigator.userAgent}`.slice(0, 400), at: fs.serverTimestamp() });
  try { localStorage.setItem(key, JSON.stringify({ day, n: n + 1 })); } catch { /* 저장 못 해도 보낸 것은 보낸 것 */ }
}
window.ONLINE = { report: (...a) => limit(report(...a)), on: !!CONFIG, checkNick, push: (...a) => limit(push(...a)), top: (...a) => limit(top(...a)), leave: (...a) => limit(leave(...a)) };
window.dispatchEvent(new Event('online-ready'));
