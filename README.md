# myWebBoard · 웹프로그래밍 13주차

웹프로그래밍 13주차 실습 저장소입니다. 저장소 루트는 [Render 시연 앱](https://mywebboard-week13.onrender.com)이고, `practice/`에는 영상 순서에 맞춰 정리한 차시별 실습 코드가 있습니다.

| 경로 | 확인 내용 |
| --- | --- |
| `/` | EJS 사용자 목록, SQL 집계 결과, 회원가입 폼을 한 화면에 표시 |
| `/users` | Express가 EJS에 예시 사용자 배열을 넘겨 목록을 렌더링 |
| `/users/reg` | EJS로 회원가입 폼을 표시하고 POST 본문 파싱과 필수값 확인 |
| `/health` | 서버 상태를 JSON으로 반환 |

가입 POST는 영상 속 미구현 저장 단계에 해당하므로 입력을 저장하지 않습니다. 유효한 예시 요청에는 폼 전송 확인 메시지와 상태 코드 501을 반환합니다.

첫 화면의 SQL 표는 2차시 `examples.sql`을 메모리 SQLite 데이터베이스에서 실행한 결과입니다. 차시별 실습 폴더에는 MySQL 연결 예제도 있습니다.

## 시연 앱 실행

```sh
npm ci
npm start
```

브라우저에서 `http://localhost:3000/`를 엽니다. 루트의 `npm run db:check`는 `.env.example`을 `.env`로 복사해 본인의 MySQL 실습 DB 정보를 입력한 뒤 사용할 수 있습니다. `.env`는 저장소에 커밋하지 않습니다.

## 차시별 실습

각 차시 폴더에서 `npm install`을 실행합니다. 웹 서버 예제를 하나씩 실행하면 기본 포트 `3000`을 함께 사용할 수 있습니다.

| 차시 | 실습 파일과 실행 방법 |
| --- | --- |
| [1차시 · Express 미들웨어와 EJS](practice/01-express-ejs) | `npm start`로 첫 화면과 `/users` 목록을 확인합니다. `node examples/express-routing-before.js`는 라우터 적용 전 예제입니다. `examples/ejs-syntax.ejs`에서 EJS 조건문, 값 표시, 파일 포함 문법을 볼 수 있습니다. |
| [2차시 · MySQL](practice/02-mysql) | `.env.example`을 `.env`로 복사해 연습용 DB 정보를 입력합니다. `npm run db:callback`과 `npm run db:promise`로 콜백과 `async/await` 방식을 각각 실행합니다. `examples.sql`에는 전용 연습 테이블, 삽입, 조회 조건, 정렬, 집계, 수정, 삭제 예제가 있습니다. |
| [3차시 · myWebBoard](practice/03-myWebBoard) | `npm start` 후 `/users/reg`에서 수업의 회원가입 화면을 확인합니다. `schema.sql`은 회원 테이블 정의입니다. 회원가입 폼의 정보 저장은 후속 실습입니다. |

## Render

Web Service를 이 저장소의 `main`에 연결합니다. 런타임은 Node, 인스턴스는 Free, 빌드 명령은 `npm ci`, 시작 명령은 `npm start`, 상태 확인 경로는 `/health`입니다. 회원가입 화면 시연에는 DB 환경 변수가 필요하지 않습니다.

