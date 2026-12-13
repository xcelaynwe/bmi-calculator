const express = require('express');
const calculateBmi = require('../utils/calculateBmi');
const renderPage = require('../views/page');
const router = express.Router();
router.get('/', (req, res) => {
  res.send(renderPage());
});
router.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(
      renderPage({
        error: 'Invalid input: weight and height must be positive numbers.',
        weight: req.body.weight,
        height: req.body.height,
      })
    );
  }
  const result = calculateBmi(weight, height);
  res.send(renderPage({ result, weight, height }));
});
module.exports = router;