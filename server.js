const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

// Serve your index.html frontend
app.use(express.static('.'));

// Backend REST API endpoint
app.get('/api/hello', (req, res) => {
  const name = req.query.name || 'World';
  res.send(`Hello, ${name}! This response came live from Azure App Service in Switzerland North.`);
});

app.listen(port, () => console.log(`Running on port ${port}`));
