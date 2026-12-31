// 게임 기록(S)에서 서버에 올릴 값만 뽑는다. 실명, 학교, 나이는 다루지 않는다.
export const NICK = 10, KEEP = 28, STARS_A_DAY = 10;
const pad = (n) => String(n).padStart(2, '0');
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** 그 날이 든 주의 월요일 */
export function weekOf(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return ymd(x); }
const BAD = ['시발', '씨발', 'ㅅㅂ', '병신', 'ㅂㅅ', '개새', '새끼', '좆', '존나', '지랄', '꺼져', '닥쳐', '섹스', '보지', '자지', '창녀', '느금', '니애미', '엠창', '찐따', 'fuck', 'shit', 'bitch', 'sex'];
/** 별명을 다듬는다. 쓸 수 없으면 이유를 돌려준다 */
export function checkNick(v) {
  const n = String(v ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!n) return { err: '별명을 적어 주세요.' };
  if ([...n].length > NICK) return { err: `별명은 ${NICK}글자까지예요.` };
  if (!/^[\p{Script=Hangul}A-Za-z0-9 _.\-]+$/u.test(n)) return { err: '한글, 영어, 숫자만 쓸 수 있어요.' };
  if (/\d{4,}/.test(n)) return { err: '전화번호나 생일 같은 긴 숫자는 쓰지 않아요.' };
  const flat = n.toLowerCase().replace(/[\s_.\-0-9]/g, '');
  if (BAD.some((b) => flat.includes(b))) return { err: '다른 별명으로 해 주세요.' };
  return { nick: n };
}
/** S.hs = { '날짜': {n 판 수, p 정확도 50% 이상 판 수, a 정확도 합, t 타수 합, s 별 3개 수} } */
export function record(S, isle, level, now = new Date()) {
  const week = weekOf(now), hs = S.hs || {}, today = ymd(now);
  const keys = Object.keys(hs).filter((k) => /^\d{4}-\d\d-\d\d$/.test(k) && k <= today).sort().slice(-KEEP);
  const wk = keys.filter((k) => k >= week);
  const wd = wk.filter((k) => hs[k].p > 0).length, ws = wk.reduce((n, k) => n + Math.min(STARS_A_DAY, hs[k].s || 0), 0);
  const days = {};
  for (const k of keys) { const h = hs[k]; days[k] = { n: h.n, a: Math.round(h.a / Math.max(1, h.n)), t: Math.round(h.t / Math.max(1, h.n)), s: h.s || 0 }; }
  return { week, wd, ws, rk: S.rk, lf: S.lf, isle, lv: level, days, total: S.days?.length || 0 };
}
