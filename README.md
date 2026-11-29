# myWebBoard · 웹프로그래밍 13주차

Express 미들웨어, EJS, MySQL 설정, 회원가입 폼을 묶은 실습입니다. 영상에서 시연한 회원가입 화면과 폼 전송을 확인할 수 있습니다.

| 경로 | 확인 내용 |
| --- | --- |
| `/` | 실습 홈 |
| `/users` | Express가 EJS에 예시 사용자 배열을 넘겨 목록을 렌더링 |
| `/users/reg` | EJS로 회원가입 폼을 표시하고 POST 본문 파싱과 필수값 확인 |
| `/health` | 서버 상태를 JSON으로 반환 |

가입 POST는 영상 속 미구현 저장 단계에 해당하므로 입력을 저장하지 않습니다. 유효한 예시 요청에는 폼 전송 확인 메시지와 상태 코드 501을 반환합니다.

## 실행

```sh
npm ci
npm start
```

브라우저에서 `http://localhost:3000/users/reg`를 엽니다. 2차시 MySQL 예제는 `.env.example`을 `.env`로 복사하고 본인 실습 DB 정보를 넣은 뒤 `npm run db:check`로 확인합니다. `db/schema.sql`에는 영상의 회원 테이블 정의가 들어 있습니다. `.env`는 저장소에 커밋하지 않습니다.

## Render

Web Service를 이 저장소의 `main`에 연결합니다. 런타임은 Node, 인스턴스는 Free, 빌드 명령은 `npm ci`, 시작 명령은 `npm start`, 상태 확인 경로는 `/health`입니다. 회원가입 화면 시연에는 DB 환경 변수가 필요하지 않습니다.

