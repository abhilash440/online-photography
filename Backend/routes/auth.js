const express = require('express');
const router = express.Router();

router.post('/register', (req, res) => {
  const { username, email, password } = req.body;
  // Do your database logic here
  console.log("Received:", req.body);
  res.status(200).json({ message: 'User registered successfully!' });
});

module.exports = router;
