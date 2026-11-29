const express = require('express');
const router = express.Router();

const exampleUsers = [
  { name: 'John', email: 'john@example.com' },
  { name: 'Jane', email: 'jane@example.com' },
];

router.get('/', (req, res) => {
  res.render('users', { users: exampleUsers });
});

function registrationResult(body) {
  const required = ['userid', 'passwd', 'name', 'email'];
  if (required.some(field => typeof body?.[field] !== 'string' || !body[field].trim())) {
    return { status: 400, notice: '모든 입력칸에 실습용 예시 값을 입력해 주세요.' };
  }
  return { status: 501, notice: '폼 전송을 확인했습니다. 회원 정보 저장은 후속 실습입니다.' };
}

router.route('/reg')
  .get((req, res) => res.render('register'))
  .post((req, res) => {
    const { status, notice } = registrationResult(req.body);
    res.status(status).render('register', { notice });
  });

module.exports = { router, exampleUsers, registrationResult };

