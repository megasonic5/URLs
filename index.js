import express from 'express';

const app = express();
const port = 3000;

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index', { name: 'Prueba a poner otra cosa en la URL' });
});

app.get('/:name', (req, res) => {
  const name = "Pusiste " + req.params.name + " en la URL";
  res.render("index", {name: name});
});

app.listen(port, () => {
  console.log('Server is running on http://localhost:3000');
});