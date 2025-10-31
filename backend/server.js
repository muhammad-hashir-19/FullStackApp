const express = require('express');
const app = express();
const PORT = 5000;

app.get('/api', (req, res) => {
  res.send('Backend API running!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
