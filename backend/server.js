require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json());

app.get('/produtos', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, nome, preco, descricao FROM produtos ORDER BY id DESC');
    return res.status(200).json(rows);
  } catch (error) {
    console.error('Erro ao buscar produtos:', error.message);
    return res.status(500).json({ message: 'Erro ao buscar produtos.' });
  }
});

app.post('/produtos', async (req, res) => {
  const { nome, preco, descricao } = req.body;

  if (!nome || preco === undefined || preco === null) {
    return res.status(400).json({ message: 'Nome e preco sao obrigatorios.' });
  }

  const precoNumber = Number(preco);
  if (Number.isNaN(precoNumber) || precoNumber < 0) {
    return res.status(400).json({ message: 'Preco invalido.' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO produtos (nome, preco, descricao) VALUES (?, ?, ?)',
      [nome, precoNumber, descricao || null]
    );

    return res.status(201).json({
      id: result.insertId,
      nome,
      preco: precoNumber,
      descricao: descricao || null
    });
  } catch (error) {
    console.error('Erro ao cadastrar produto:', error.message);
    return res.status(500).json({ message: 'Erro ao cadastrar produto.' });
  }
});

app.delete('/produtos/:id', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'ID invalido.' });
  }

  try {
    const [result] = await pool.query('DELETE FROM produtos WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Produto nao encontrado.' });
    }

    return res.status(204).send();
  } catch (error) {
    console.error('Erro ao excluir produto:', error.message);
    return res.status(500).json({ message: 'Erro ao excluir produto.' });
  }
});
app.get('/', (_req, res) => {
  res.json({ message: 'API de produtos ativa.' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


