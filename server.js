const express = require('express');
const path = require('path');
const app = express();
const port = 8000;

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Default route
app.get('/', (req, res) => {
  res.send('Im default');
});

// Hello route
app.get('/hello', (req, res) => {
  res.send('Hello World!');
});

// Example with params & query
app.get('/api/posts/:year/:month', (req, res) => {
  // res.send(req.params); // if you want params
  res.send(req.query);     // if you want query values
});

app.get('/json', (req, res) => {
  res.json({ name: 'laxmi', age: 21, city: 'Warangal' });
});


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});
