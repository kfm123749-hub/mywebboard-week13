const express = require('express');
const router = express.Router();

router.route('/reg')
  .get((req, res) => {
    res.render('register');
  })
  .post(async (req, res) => {
    // 영상과 원본 저장소의 POST 함수 본문은 비어 있다.
    // 보완: 폼을 제출했을 때 응답 없이 기다리지 않도록 501을 반환한다.
    // 이 라우트는 회원 정보를 저장하지 않는다.
    res.status(501).send('회원 정보 저장은 이 실습 영상의 범위에 포함되지 않습니다.');
  });

module.exports = router;
