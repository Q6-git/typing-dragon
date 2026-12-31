import { initializeApp } from 'firebase/app';
import * as auth from 'firebase/auth';
import * as fs from 'firebase/firestore/lite';
export { auth, fs };
// name 을 다르게 주면 로그인 상태가 따로 저장된다 (게임의 익명 사용자와 관리자 구글 계정)
export function connect(config, emulator, name) {
  const app = name ? initializeApp(config, name) : initializeApp(config), a = auth.getAuth(app), db = fs.getFirestore(app);
  if (emulator) { auth.connectAuthEmulator(a, 'http://127.0.0.1:9099', { disableWarnings: true }); fs.connectFirestoreEmulator(db, '127.0.0.1', 8080); }
  return { a, db };
}
