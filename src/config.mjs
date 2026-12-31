// Firebase 콘솔에서 복사한 값을 읽는다. JSON 도, `const firebaseConfig = {...};` 모양도 된다. 코드로 실행하지 않고 값만 뽑는다.
export function parseConfig(text) {
  if (!text?.trim()) return null;
  const out = {};
  for (const k of ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId']) {
    const m = text.match(new RegExp(`["']?\\b${k}\\b["']?\\s*:\\s*["']([^"']+)["']`));
    if (m) out[k] = m[1];
  }
  return out.apiKey && out.projectId && out.appId ? out : null;
}
