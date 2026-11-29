-- 전용 연습 DB에서 실행하는 예제. 테이블 이름을 영상의 user에서
-- sql_practice_user로 변경하고, 여러 조회 예제를 확인할 샘플 데이터를 넣었다.
-- 이미 연습 테이블이 있다면 첫 두 문장 대신 SELECT 예제부터 실행한다.

CREATE TABLE sql_practice_user (
  userid VARCHAR(20) NOT NULL PRIMARY KEY,
  name VARCHAR(20) NOT NULL,
  email VARCHAR(50),
  age INT
);

INSERT INTO sql_practice_user (userid, name, email, age) VALUES
  ('test01', '홍길동', 'test01@example.com', 20),
  ('test02', '김철수', 'test02@example.com', 25),
  ('test03', '전우치', 'test03@naver.com', 20),
  ('test04', '박영희', 'test04@example.org', 30),
  ('test05', '박영희', 'test05@naver.com', 25);

-- 일부 필드만 넣기
INSERT INTO sql_practice_user (userid, name) VALUES ('test06', '홍길동');

-- 전체 또는 특정 열 조회
SELECT * FROM sql_practice_user;
SELECT userid, name FROM sql_practice_user;

-- WHERE, AND, OR
SELECT * FROM sql_practice_user WHERE name = '홍길동';
SELECT email FROM sql_practice_user WHERE userid = 'test02' AND name = '김철수';
SELECT * FROM sql_practice_user WHERE name = '박영희' OR name = '전우치';

-- 범위, 목록, 문자열 패턴
SELECT * FROM sql_practice_user WHERE age BETWEEN 20 AND 30;
SELECT * FROM sql_practice_user WHERE name IN ('홍길동', '김철수', '전우치');
SELECT * FROM sql_practice_user WHERE userid LIKE '%es%';
SELECT * FROM sql_practice_user WHERE userid LIKE '_es_';
SELECT * FROM sql_practice_user WHERE name LIKE '홍%';
SELECT * FROM sql_practice_user WHERE userid LIKE 't_____';
SELECT * FROM sql_practice_user WHERE email LIKE '%.com';
SELECT * FROM sql_practice_user WHERE email LIKE '%naver%';

-- 중복 제거, 정렬, 집계, 조회 범위
SELECT DISTINCT name, email FROM sql_practice_user;
SELECT * FROM sql_practice_user ORDER BY name, userid;
SELECT name, COUNT(userid) AS user_count FROM sql_practice_user GROUP BY name;
SELECT COUNT(*) AS user_count, SUM(age) AS age_sum, AVG(age) AS age_avg,
       MAX(age) AS age_max, MIN(age) AS age_min
FROM sql_practice_user;
SELECT * FROM sql_practice_user ORDER BY userid LIMIT 1, 3;

-- 예제 레코드 한 건 수정 및 삭제
UPDATE sql_practice_user SET name = '고길동' WHERE userid = 'test05';
DELETE FROM sql_practice_user WHERE userid = 'test05';

-- 테이블 구조를 변경하거나 연습을 마친 뒤 테이블을 삭제하는 문법
-- ALTER TABLE sql_practice_user ADD COLUMN reg_date DATETIME;
-- DROP TABLE sql_practice_user;
