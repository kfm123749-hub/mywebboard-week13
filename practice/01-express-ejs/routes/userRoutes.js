const express = require('express');
const router = express.Router();

router.route('/')
  .get((req, res) => {
    // 미들웨어 영상에서의 응답 예시.
    // return res.status(200).send('Get all users');

    // EJS 영상에서 사용자 목록을 렌더링하는 코드로 바꾼다.
    const users = [
      { name: 'John', email: 'john@aaa.bbb', phone: '123456789' },
      { name: 'Jane', email: 'jane@aaa.bbb', phone: '67891234' },
    ];
    return res.render('getAllUsers', { heading: 'User List', users });
  })
  .post((req, res) => {
    const { id, passwd, name, email, phone } = req.body || {};
    if (!id || !passwd || !name || !email || !phone) {
      return res.status(400).send('필수값이 입력되지 않았습니다.');
    }
    return res.status(201).send('Create a new user');
  });

router.route('/:id')
  .get((req, res) => {
    res.status(200).send(`Get user with ID: ${req.params.id}`);
  })
  .put((req, res) => {
    res.status(200).send(`Update user with ID: ${req.params.id}`);
  })
  .delete((req, res) => {
    res.status(200).send(`Delete user with ID: ${req.params.id}`);
  });

module.exports = router;
