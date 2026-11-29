-- 영상에서 phpMyAdmin 화면으로 만든 user 테이블을 SQL로 옮긴 코드.
-- 선택한 실습 DB에 동일한 테이블이 없는 경우 실행한다.

CREATE TABLE IF NOT EXISTS `user` (
  userid VARCHAR(20) NOT NULL PRIMARY KEY,
  passwd VARCHAR(128) NOT NULL,
  name VARCHAR(20) NOT NULL,
  email VARCHAR(50) NOT NULL,
  reg_date DATETIME NOT NULL
);
