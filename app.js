/*-------------------------------- Constants --------------------------------*/
const $display = $('.display');
const $numbers = $('.number');
const $operators = $('.operator');
const $equals = $('.equals');

/*-------------------------------- Variables --------------------------------*/
let allDisplay = [];

/*----------------------------- Event Listeners -----------------------------*/

$numbers.on('click', function () {
  const value = $(this).text();
  allDisplay.push(value);
  $display.text(allDisplay.join(""));
});

$operators.on('click', function () {
  const currentOp = $(this).text();

  if (currentOp !== 'C') {
    // Validate operator use
    if (!validateOp(currentOp)) {
      $display.text("Invalid operation");
      return;
    }

    allDisplay.push(currentOp);
    $display.text(allDisplay.join(""));
  }

  // Clear screen
  if (currentOp === 'C') {
    allDisplay = [];
    $display.text("");
  }
});

/*-------------------------------- Functions --------------------------------*/

function validateOp(op) {
  const lastItem = allDisplay[allDisplay.length - 1];

  if (!lastItem && isNaN(op)) return false;
  if (isNaN(lastItem) && isNaN(op)) return false;

  return true;
}

// Math functions
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const divide = (a, b) => a / b;
const multiply = (a, b) => a * b;

// Equals button
$equals.on('click', function () {
  const expression = allDisplay.join("");

  // Detect operator
  let operator = null;
  if (expression.includes('+')) operator = '+';
  else if (expression.includes('-')) operator = '-';
  else if (expression.includes('*')) operator = '*';
  else if (expression.includes('/')) operator = '/';

  if (!operator) {
    $display.text(expression);
    return;
  }

  const parts = expression.split(operator);
  const num1 = parseFloat(parts[0]);
  const num2 = parseFloat(parts[1]);

  let result;
  if (operator === '+') result = add(num1, num2);
  if (operator === '-') result = subtract(num1, num2);
  if (operator === '*') result = multiply(num1, num2);
  if (operator === '/') result = divide(num1, num2);

  $display.text(result);
  allDisplay = [result.toString()];
});
