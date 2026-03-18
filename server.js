const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();
const PORT = 3000;


const SECRET_CODE = '302024';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: 'bombay-gafla-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: {
      secure: false,
      httpOnly: true
    }
  })
);

// Serve all files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Main route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Check the unlock code
app.post('/check-code', (req, res) => {
  const { code } = req.body;
 
  if (code === SECRET_CODE) {
    req.session.hiddenUnlocked = true;
    return res.json({ success: true });
  }

  return res.json({ success: false });
});

// Protected hidden profile page
app.get('/hidden-profile', (req, res) => {
  if (req.session.hiddenUnlocked) {
    return res.sendFile(path.join(__dirname, 'hidden-profile.html'));
  }

  return res.status(403).send('Access denied. Enter the correct code first.');
});

// Optional reset route for testing
app.get('/reset', (req, res) => {
  req.session.hiddenUnlocked = false;
  res.send('Access reset.');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});