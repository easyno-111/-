# 도토리 모험 3.0 기기 간 저장

게임 배포는 GitHub Pages를 그대로 사용합니다. Firebase Authentication과 Realtime Database만 사용합니다. 포털과 별개의 게임 전용 프로젝트를 사용하세요. 설정 전에도 게스트 모드는 동작합니다.

## 최초 한 번 설정

1. [Firebase 콘솔](https://console.firebase.google.com/)에서 새 프로젝트를 만듭니다. Analytics는 선택 사항입니다.
2. 빌드 → Authentication → 시작하기 → 로그인 방법에서 Google을 사용 설정합니다. 지원 이메일을 선택하고 저장합니다.
3. Authentication → 설정 → 승인된 도메인에 `easyno-111.github.io`를 추가합니다. 주소의 경로와 https 부분은 제외합니다.
4. 빌드 → Realtime Database → 데이터베이스 만들기에서 위치를 선택하고 잠금 모드로 시작합니다. 규칙 탭에서 **새 전용 데이터베이스에만** [acorn-database.rules.json](acorn-database.rules.json)의 내용 전체를 붙여 넣고 게시합니다. 기존 포털의 규칙은 그대로 두세요.
5. 프로젝트 개요에서 웹 앱(</>)을 등록합니다. Hosting 설정은 건너뜁니다. 프로젝트 설정 → 일반 → 내 앱 → SDK 설정 및 구성 → 구성에서 firebaseConfig의 중괄호 부분을 복사합니다. databaseURL이 없다면 Realtime Database의 데이터 탭에 표시된 URL을 추가합니다.
6. GitHub에서 [acorn-firebase.js](acorn-firebase.js)의 `export default` 뒤 중괄호 부분만 교체하고 변경을 PR로 반영합니다. 웹 앱용 구성만 사용합니다. 서비스 계정 JSON이나 개인 키는 넣지 마세요.
7. Pages 배포 후 [게임](https://easyno-111.github.io/-/acorn-knight.html?v=3.0.0)에서 저장 · 로그인 → Google 로그인을 누릅니다. 팝업을 허용합니다.

## 이어하기와 복구

- 첫 연결 시 이 브라우저의 게스트 마을과 자동 저장 3칸을 복사할 수 있습니다. 예전 비밀번호 저장은 게스트에서 먼저 불러와 지도에 진입하세요. 예전 Apps Script 서버 데이터는 자동 이전되지 않습니다.
- 새로 페이지를 열면 게스트로 시작합니다. 기존 계정으로 로그인하면 서버의 마을과 슬롯이 열립니다. 게스트 기록과 합산되지 않습니다.
- 일반 모험은 지도에 돌아왔을 때 자동 저장합니다. 상점 구매 후 이어하면 구매 결과를 반영한 지도로 복귀합니다. 전투 중 종료하면 해당 전투 이전 지도에서 다시 시작합니다. 영구 유물은 획득 즉시 별도로 반영합니다. 일일 도전, 무한 심연, 훈련장과 시간 제한 모드의 전투는 저장하지 않습니다.
- 기기 A에서 지도 → 저장 → 자동 저장 후 첫 화면으로 돌아가 ☁ 저장 완료를 확인합니다. 기기 B에서 같은 Google 계정으로 로그인하여 같은 슬롯의 영웅, 체력, 보관소를 확인합니다. 두 기기에서 동시에 진행하지 마세요.
- 네트워크 오류 시 같은 기기에서 다시 로그인해 미전송 기록을 확인합니다. 충돌 시 첫 화면의 저장 메뉴에서 어느 쪽을 유지할지 선택합니다. 직전 서버 저장 복원은 마을과 슬롯 전체를 한 번 되돌립니다. 내 계정의 직전 동기화 한 건만 보관합니다.
- 동기화 데이터는 acornV3/사용자UID에 저장합니다. 규칙은 사용자 간 읽기와 쓰기를 분리합니다. 본인이 조작한 점수나 장비까지 검증하는 서버는 포함하지 않습니다. 공용 기기에는 로컬 캐시가 남습니다.

## 오류 확인

- Firebase 설정 대기 중이면 설정 파일 교체와 Pages 배포를 확인하세요.
- auth/unauthorized-domain이면 승인된 도메인, auth/operation-not-allowed이면 Google 제공업체를 확인하세요.
- PERMISSION_DENIED이면 프로젝트와 databaseURL이 일치하는지, 전용 데이터베이스에 규칙을 게시했는지 확인하세요. 공개 읽기나 쓰기로 변경하지 마세요.

[웹 앱 등록](https://firebase.google.com/docs/web/setup) · [Google 로그인](https://firebase.google.com/docs/auth/web/google-signin) · [Realtime Database](https://firebase.google.com/docs/database/web/start)
