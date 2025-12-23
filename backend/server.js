const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Fetch transactions
app.get('/transactions', (req, res) => {
  const sql = `
    SELECT c.name AS category, t.amount, t.txn_type, t.txn_date
    FROM transactions t
    JOIN categories c ON t.category_id = c.category_id
  `;
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Add transaction
app.post('/add', (req, res) => {
  const { category_id, amount, txn_type, txn_date } = req.body;

  const sql = `
    INSERT INTO transactions (user_id, category_id, amount, txn_type, txn_date)
    VALUES (1, ?, ?, ?, ?)
  `;

  db.query(sql, [category_id, amount, txn_type, txn_date], err => {
    if (err) throw err;
    res.send('Transaction Added');
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
