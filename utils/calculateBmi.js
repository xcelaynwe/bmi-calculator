function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  let category, cssClass;
  if (bmi < 18.5) {
    category = 'Underweight';
    cssClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    cssClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    cssClass = 'overweight';
  } else {
    category = 'Obese';
    cssClass = 'obese';
  }
  return { bmi: bmi.toFixed(1), category, cssClass };
}
module.exports = calculateBmi;