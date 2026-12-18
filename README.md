# 바람상점

## 소개

바람상점은 학습용 쇼핑몰입니다. 상품 목록을 보고 검색하고 장바구니에 담아 수량과 합계를 확인할 수 있습니다.

실제 결제는 하지 않으며, 개인정보도 저장하지 않습니다.

## 파일 역할

| 파일 또는 폴더 | 역할 |
| --- | --- |
| `index.html` | 상품 목록과 장바구니 화면을 구성하는 HTML 파일 |
| `style.css` | 화면의 레이아웃과 디자인을 담당하는 스타일 파일 |
| `app.js` | 화면 표시와 상품 검색, 장바구니 조작을 연결하는 실행 코드 |
| `cart.js` | 장바구니 수량 변경과 합계 계산을 담당하는 함수 모음 |
| `storage.js` | 장바구니를 브라우저에 저장하고 복원하는 함수 모음 |
| `search.js` | 상품 검색어를 정리하고 상품을 검색하는 함수 모음 |
| `products.json` | 화면에 보여 줄 상품 목록 데이터 |
| `package.json` | 프로젝트 이름과 실행 및 테스트 명령을 정의하는 설정 파일 |
| `.env.example` | 결제 API 키처럼 실제 값은 별도 환경 변수로 관리해야 함을 보여 주는 예시 파일 |
| `.gitignore` | `node_modules/`와 실제 환경 변수 파일 `.env`를 Git에 올리지 않도록 제외하는 파일 |
| `images/mug-photo.png` | 머그컵 상품 사진 |
| `images/pouch-photo.png` | 파우치 상품 사진 |
| `images/note-photo.png` | 노트 상품 사진 |
| `tests/search.test.mjs` | 상품 검색 동작을 확인하는 테스트 |
| `tests/storage.test.mjs` | 장바구니 저장과 복원 동작을 확인하는 테스트 |
| `tests/tests/cart.test.mjs` | 장바구니 항목과 수량 동작을 확인하는 테스트 |
| `docs/장애보고서_v2.md` | v2 수량 처리 장애의 증상, 원인, 조치와 재검증 내용을 정리한 문서 |
| `docs/비밀값_점검표.md` | 저장소의 비밀값 점검 일자와 점검 결과를 정리한 문서 |
| `.github/copilot-instructions.md` | VS Code Copilot이 프로젝트를 쉽게 이해하도록 돕는 작업 규칙 |
| `.github/workflows/ci.yml` | push와 pull request 때 테스트와 GitHub Pages 배포를 실행하는 워크플로 |
| `README.md` | 프로젝트 소개와 실행 방법을 설명하는 문서 |

## 준비

- Windows
- Visual Studio Code
- Node.js 22 이상
- Git

## 실행

VS Code Copilot에게 다음과 같이 요청합니다.

```text
이 쇼핑몰을 내 컴퓨터에서 볼 수 있게 띄워 줘
```

또는 터미널에서 다음 명령을 실행합니다.

```powershell
npm start
```

터미널에 표시된 로컬 서버 주소를 웹 브라우저에서 엽니다.

`index.html`을 더블클릭해서 열지 않습니다.

## 테스트

PowerShell에서 다음 명령을 실행합니다.

```powershell
npm test
```

PowerShell의 실행 정책 때문에 `npm.ps1`을 실행할 수 없으면 다음 명령을 사용합니다.

```powershell
npm.cmd test
```

테스트는 20개입니다.

## 배포

Azure Static Web Apps 배포를 대상으로 합니다.

- 앱 위치: 확인 필요
- 출력 위치: 확인 필요
- `skip_app_build`: 확인 필요
- 배포 주소: 【여기에 내 배포 주소】

현재 저장소의 `.github/workflows/ci.yml`에는 Azure Static Web Apps 배포 설정이 없고 GitHub Pages 배포 설정만 있습니다. Azure 배포 설정 파일을 찾지 못했기 때문에 앱 위치, 출력 위치와 `skip_app_build` 값은 확인할 수 없습니다.

## 장애 사례

[v2 장애 보고서](./docs/장애보고서_v2.md)

## 한계

- 실제 결제, 회원 기능, 주문 접수는 제공하지 않습니다.
- 브라우저에 표시되는 합계는 화면 확인용입니다.
- 실제 서비스에서는 서버에서 합계를 다시 계산해야 합니다.
