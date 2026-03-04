const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// In-memory storage
const responses = [];

// GET - serve survey page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/survey.html');
});

// GET - fetch all responses
app.get('/responses', (req, res) => {
  res.json({ count: responses.length, data: responses });
});

// POST - submit survey
app.post('/submit', (req, res) => {
  const { name, email, rating, category, feedback } = req.body;

  if (!name || !rating || !feedback) {
    return res.status(400).json({ success: false, message: 'Please fill all required fields.' });
  }

  const entry = {
    id: responses.length + 1,
    name, email, rating, category, feedback,
    submittedAt: new Date().toLocaleString()
  };

  responses.push(entry);
  res.json({ success: true, message: 'Thank you for your feedback!', entry });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});