const express = require('express');
const app = express();
const db = require('./models/db');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', { rooms: db.getAllRooms() });
});

app.get('/room/:id', (req, res) => {
  const room = db.getRoomById(req.params.id);
  res.render('room', { room });
});

app.post('/book', (req, res) => {
  db.addBooking(req.body);
  res.redirect('/');
});

app.listen(3000, () => console.log('Monolith running at http://localhost:3000'));
