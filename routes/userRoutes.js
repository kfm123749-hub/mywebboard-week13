const express = require('express');
const router = express.Router();

const exampleUsers = [
  { name: 'John', email: 'john@example.com' },
  { name: 'Jane', email: 'jane@example.com' },
];

router.get('/', (req, res) => {
  res.render('users', { users: exampleUsers });
});

router.route('/reg')
  .get((req, res) => res.render('register'))
  .post((req, res) => {
    const required = ['userid', 'passwd', 'name', 'email'];
    if (required.some(field => typeof req.body?.[field] !== 'string' || !req.body[field].trim())) {
      return res.status(400).render('register', { notice: '모든 입력칸에 실습용 예시 값을 입력해 주세요.' });
    }
    // 13주차 영상의 구현 범위는 여기까지다.
    return res.status(501).render('register', { notice: '폼 전송을 확인했습니다. 회원 정보 저장은 후속 실습입니다.' });
  });

module.exports = router;
