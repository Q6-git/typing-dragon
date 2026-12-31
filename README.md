# 용 키우기 타자

블록 용을 키우며 한글 타자를 익히는 웹 게임.

- `web/` 게임 (`index.html` 규칙과 화면, `cast.js` 용과 주인공, `base.js` 기지, `art.js` 3D 장면) 과 관리자 화면 `admin.html`
- `src/` 온라인 코드 (랭킹, 사용 기록, 의견)
- `firestore.rules` 보안 규칙

```bash
npm install
npm run build         # dist/ 만들기
npm test              # 별명, 주간 집계 시험
npm run test:rules    # 보안 규칙과 온라인 코드 시험 (Java 필요)
```

`main` 에 올리면 GitHub Actions 가 시험하고 GitHub Pages 로 배포한다.

## 처음 한 번: GitHub Pages 켜기

저장소 **Settings → Pages → Source** 를 **GitHub Actions** 로 바꾼 뒤, **Actions** 탭에서 실패한 작업을 다시 실행한다.

## 온라인 랭킹 켜기 (Firebase)

설정이 없으면 랭킹 탭과 의견 보내기가 숨고, 게임은 그대로 된다.

1. [Firebase 콘솔](https://console.firebase.google.com)에서 새 프로젝트를 만든다
2. **Authentication → 로그인 방법** 에서 **익명** 과 **Google** 을 켠다 (익명은 아이들, Google 은 관리자)
3. **Authentication → 설정 → 승인된 도메인** 에 `<사용자>.github.io` 를 추가한다
4. **Firestore Database** 를 프로덕션 모드로 만든다 (위치 `asia-northeast3` 서울)
5. Firestore 의 **규칙** 탭에 이 저장소의 `firestore.rules` 내용을 모두 붙여 넣고 **게시** 한다
6. **프로젝트 설정 → 내 앱 → 웹 앱** 을 추가하고 `firebaseConfig` 를 복사한다
7. GitHub 저장소 **Settings → Secrets and variables → Actions → Variables** 에 `FIREBASE_CONFIG` 로 붙여 넣는다 (웹 앱 설정은 공개돼도 되는 값이다. 보호는 보안 규칙이 한다)
8. **Actions** 탭에서 배포를 다시 실행한다

## 관리자 되기

`admin.html` 을 열어 구글로 로그인하면 문서 ID 가 나온다. Firestore 에 `admins` 컬렉션을 만들고 그 ID 로 빈 문서를 하나 만든 뒤 새로고침한다.

## 저장하는 것

랭킹에 참여한 사람만 저장한다. 별명, 계급, 연습한 날, 날짜별 판 수와 정확도와 타수, 진행한 섬. 실명, 학교, 나이는 받지 않는다. 랭킹에서 빠지면 지워진다. 게임 계산은 브라우저에서 하므로 마음먹고 조작한 기록까지 막지는 못한다. 관리자 화면에서 숨길 수 있다.
