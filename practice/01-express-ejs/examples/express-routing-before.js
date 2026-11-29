// 앞 단계 예제. app.js와 동시에 실행하지 않는다.
const express = require('express');
const path = require('node:path');
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});
app.get('/users', (req, res) => {
  res.status(200).send('Get all users');
});
app.post('/users', (req, res) => {
  res.status(201).send('Create a new user');
});
app.get('/users/:id', (req, res) => {
  res.status(200).send(`Get user with ID: ${req.params.id}`);
});
app.put('/users/:id', (req, res) => {
  res.status(200).send(`Update user with ID: ${req.params.id}`);
});
app.delete('/users/:id', (req, res) => {
  res.status(200).send(`Delete user with ID: ${req.params.id}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
