const express = require('express');
const app = express();
const PORT = process.env.API_PORT || 4000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'api' });
});

app.listen(PORT, () => {
  console.log(`API server at http://localhost:${PORT}`);
});
