function calculateBMI(){
     const weight = parseFloat(document.getElementById('weight').value);
     const height = parseFloat(document.getElementById('height').value) / 100;
     const result = document.getElementById('result');
if (isNaN(weight) || isNaN(height) || height <= 0) {
  result.innerText = 'please enter valid weight and height values.';
    return;
}

const bmi = weight / (height * height);
let category = '';

 if (bmi < 18.5) {
    category ='underweight';
 }
  else if (bmi < 24.9) {
    category = 'healthy weight';
  }
   else if (bmi < 29.9) {
    category = 'overweight';
  }
   else if (bmi < 34.9) {
    category = 'class 1 obesity';
  }
   else if (bmi < 39.9) {
    category = 'class 2 obesity';
  }
   else {
    category = 'severe obesity';
  }
result.innerText = `Your BMI is ${bmi.toFixed(2)} (${category})`;
}