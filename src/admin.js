// 관리자 화면: 구글로 로그인하고, admins/{uid} 문서가 있는 사람만 기록을 읽을 수 있다 (규칙이 막는다).
import { auth, fs, connect } from './fb.mjs';
import { ymd } from './record.mjs';
const CONFIG = __CONFIG__, $ = (i) => document.getElementById(i), msg = $('msg'), out = $('out');
const RK = ['이병', '일병', '상병', '병장', '하사', '중사', '상사', '원사', '준위', '소위', '중위', '대위', '소령', '중령', '대령', '준장', '소장', '중장', '대장', '원수'];
const IS = 12;
const el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
const day = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
if (!CONFIG) msg.textContent = '아직 온라인 설정(FIREBASE_CONFIG)이 없습니다.';
else {
  const { a, db } = connect(CONFIG, __EMULATOR__, 'admin');
  auth.onAuthStateChanged(a, async (u) => {
    out.replaceChildren();
    if (!u) {
      msg.textContent = '관리자 구글 계정으로 로그인하세요.';
      const b = el('button', { textContent: '구글로 로그인' });
      b.onclick = () => auth.signInWithPopup(a, new auth.GoogleAuthProvider()).catch((e) => (msg.textContent = '로그인하지 못했습니다: ' + e.code));
      out.append(b); return;
    }
    const bye = el('button', { textContent: '로그아웃', onclick: () => auth.signOut(a) });
    try {
      if (!(await fs.getDoc(fs.doc(db, 'admins', u.uid))).exists()) {
        msg.textContent = '이 계정은 아직 관리자가 아닙니다.';
        out.append(el('p', {}, 'Firebase 콘솔의 Firestore에서 ', el('b', { textContent: 'admins' }), ' 컬렉션에 아래 문서 ID로 문서를 하나 만든 뒤 새로고침하세요. 필드는 비워도 됩니다.'), el('p', {}, el('code', { textContent: u.uid })), bye); return;
      }
      const list = (await fs.getDocs(fs.query(fs.collection(db, 'usage'), fs.orderBy('at', 'desc'), fs.limit(200)))).docs.map((d) => ({ id: d.id, ...d.data() }));
      show(db, list); await notes(db); out.append(el('p', {}, bye));
    } catch (e) { msg.textContent = '기록을 읽지 못했습니다: ' + (e.code || e.message); out.append(bye); }
  });
}
async function notes(db) {
  const L = (await fs.getDocs(fs.query(fs.collection(db, 'feedback'), fs.orderBy('at', 'desc'), fs.limit(100)))).docs, K = { bug: '버그', idea: '바라는 점', etc: '그 밖에' };
  const box = el('section', { id: 'fb' }, el('h2', { textContent: `받은 의견 ${L.length}개` })); out.append(box);
  if (!L.length) box.append(el('p', { className: 's', textContent: '아직 없습니다.' }));
  for (const d of L) {
    const v = d.data(), x = el('button', { textContent: '처리함 (지우기)' }), it = el('article', {}, el('small', { textContent: `${K[v.kind] || ''} · ${v.at?.toDate?.().toLocaleString('ko-KR') ?? ''}` }), el('p', { textContent: v.text }), el('small', { textContent: v.info }), el('div', {}, x));
    x.onclick = async () => { x.disabled = true; try { await fs.deleteDoc(d.ref); it.remove(); } catch (e) { x.disabled = false; x.textContent = '실패: ' + e.code; } };
    box.append(it);
  }
}
function show(db, list) {
  const last = (r, from, to) => { let n = 0; for (let i = from; i < to; i++) if (r.days?.[day(i)]?.n) n++; return n; };
  const span = (r) => { const k = Object.keys(r.days || {}).sort()[0]; return k ? Math.round((new Date(day(0)) - new Date(k)) / 864e5) : 0; };
  const old = list.filter((r) => span(r) >= 14), keep = old.filter((r) => last(r, 0, 7) >= 3);
  msg.textContent = `새로고침하면 최신 기록이 나옵니다. 랭킹에 참여한 사람만 보입니다.`;
  const s = (v, t) => el('div', {}, el('b', { textContent: v }), el('small', { textContent: t }));
  out.append(el('div', { id: 'sum' }, s(list.length + '명', '참여한 사람'), s(list.filter((r) => last(r, 0, 7) > 0).length + '명', '최근 7일에 연습'), s(list.filter((r) => last(r, 0, 7) >= 3).length + '명', '최근 7일에 3일 이상'), s(old.length ? `${keep.length} / ${old.length}명` : '아직 없음', '시작한 지 2주 넘고도 주 3일 이상')));
  if (!list.length) { out.append(el('p', { textContent: '아직 참여한 사람이 없습니다.' })); return; }
  const tb = el('tbody');
  for (const r of list) {
    const ds = Object.keys(r.days || {}).sort(), avg = (k, L) => { const n = L.reduce((x, d) => x + r.days[d].n, 0); return n ? Math.round(L.reduce((x, d) => x + r.days[d][k] * r.days[d].n, 0) / n) : 0; };
    const g = el('span', { className: 'd', role: 'img', ariaLabel: `최근 14일 중 ${last(r, 0, 14)}일 연습` });
    for (let i = 13; i >= 0; i--) { const h = r.days?.[day(i)]; g.append(el('i', { className: h ? 'on' + (h.n < 3 ? ' lo' : '') : '', title: `${day(i)}: ${h ? `${+h.n}판, 정확도 ${+h.a}%, ${+h.t}타` : '없음'}` })); }
    const half = ds.length > 1 ? Math.floor(ds.length / 2) : 0, chg = (k, u) => { const n = avg(k, ds.slice(half)), o = half ? avg(k, ds.slice(0, half)) : n; return el('td', {}, `${n}${u} `, half ? el('small', { className: n > o ? 'up' : '', textContent: `(${n >= o ? '+' : ''}${n - o})` }) : ''); };
    const hide = el('button', { textContent: '숨기기' });
    hide.onclick = async () => {
      if (!hide.dataset.ok) { hide.dataset.ok = 1; hide.textContent = '정말 숨기기'; return; }
      hide.disabled = true;
      try {
        const b = fs.writeBatch(db); b.set(fs.doc(db, 'ban', r.id), { at: fs.serverTimestamp() });
        b.delete(fs.doc(db, 'hall', r.id)); b.delete(fs.doc(db, 'usage', r.id));
        const { weekOf } = await import('./record.mjs'); const d = new Date(); for (let i = 0; i < 100; i++) { b.delete(fs.doc(db, 'weeks', weekOf(d), 'p', r.id)); d.setDate(d.getDate() - 7); }
        await b.commit(); hide.closest('tr').remove();
      } catch (e) { hide.disabled = false; hide.textContent = '실패: ' + e.code; }
    };
    tb.append(el('tr', {}, el('td', { textContent: r.name }), el('td', {}, g), el('td', { textContent: `${last(r, 0, 7)}일 / ${last(r, 7, 14)}일` }), el('td', { textContent: ds.reduce((n, d) => n + r.days[d].n, 0) + '판' }), chg('a', '%'), chg('t', '타'),
      el('td', { textContent: `${+r.lf}생 ${RK[r.rk] || ''}` }), el('td', { textContent: r.isle >= IS ? '모두 깸' : `${+r.isle + 1}번째 섬` }), el('td', { textContent: ds.at(-1) || '' }), el('td', {}, hide)));
  }
  out.append(el('div', { className: 'scroll' }, el('table', {}, el('thead', {}, el('tr', {}, ...['별명', '최근 14일', '이번 7일 / 지난 7일', '4주 합계', '정확도', '타수', '계급', '지금 하는 곳', '마지막', ''].map((t) => el('th', { textContent: t })))), tb)));
  out.append(el('p', { className: 's', textContent: '정확도와 타수는 최근 절반의 평균이고, 괄호는 앞 절반과의 차이입니다. 흐린 칸은 하루 1~2판입니다.' }));
}
