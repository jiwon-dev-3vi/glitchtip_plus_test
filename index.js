const express = require('express');
const app = express();

app.get(['/', '/health'], (_req, res) => res.json({ fixture: 'node-22.12.0', status: 'ok' }));
app.get('/error', () => {
  throw new Error('fixture:node-22.12.0:express');
});

app.listen(process.env.PORT || 3000);
