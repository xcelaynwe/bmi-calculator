function renderPage({ result, error, weight = '', height = '' } = {}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="container">
    <h1>BMI Calculator</h1>
    <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" value="${weight}" placeholder="e.g. 70" required>
      <label for="height">Height (cm)</label>
      <input type="number" id="height" name="height" step="any" value="${height}" placeholder="e.g. 175" required>
      <button type="submit">Calculate</button>
    </form>
    <p id="client-error" class="message error" style="display:none;"></p>
    ${error ? `<p class="message error">${error}</p>` : ''}
    ${result ? `
      <div class="result ${result.cssClass}">
        <h2>Your BMI: ${result.bmi}</h2>
        <p>Category: ${result.category}</p>
      </div>` : ''}
  </div>
  <script>
    document.getElementById('bmi-form').addEventListener('submit', function (e) {
      const w = parseFloat(document.getElementById('weight').value);
      const h = parseFloat(document.getElementById('height').value);
      const err = document.getElementById('client-error');
      if (!(w > 0) || !(h > 0)) {
        e.preventDefault();
        err.textContent = 'Please enter positive numbers for weight and height.';
        err.style.display = 'block';
      }
    });
  </script>
</body>
</html>`;
}
module.exports = renderPage;