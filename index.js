require('dotenv').config();

const express = require('express');
const path = require('node:path');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

app.get('/', (req, res) => res.render('home'));
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.use('/users', userRoutes);

app.use((req, res) => res.status(404).send('요청한 페이지를 찾을 수 없습니다.'));
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status === 413 ? 413 : err.status === 400 ? 400 : 500;
  if (status === 500) console.error(err.message);
  res.status(status).json({ error: status === 500 ? '서버 오류가 발생했습니다.' : '요청 본문을 확인해 주세요.' });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => console.log(`myWebBoard listening on port ${port}`));
}

module.exports = app;

