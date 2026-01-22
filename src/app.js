import express from 'express';

const app = express();

const livros = [
  {
    id: 1,
    titulo: 'Duna, Jihad butleriana',
  },
  {
    id: 2,
    titulo: 'Duna, a profecia',
  },
  {
    id: 3,
    titulo: 'Duna, a especiaria de Arak',
  },
];

app.get('/', (req, res) => {
  res.status(200).send('curso de node.js');
});

app.get('/livros', (req, res) => {
  res.status(200).json(livros);
});

export default app;
