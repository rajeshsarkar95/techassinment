const express = require('express');
const app = express();
app.get('/reverse', (req, res) => {
  const text = req.query.text;
  if (typeof text !== 'string' || text.length === 0) {
    return res.status(400).json({ error: 'Missing or empty "text" query param' });
  }
  const reversed = [...text].reverse().join('');
  res.json({ original: text, reversed });
});

const PORT = 3001; 
app.listen(PORT, () => {
  console.log(`Express listening on http://localhost:${PORT}`);
});
