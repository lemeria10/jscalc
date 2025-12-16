// Array to store calculation history
let calculationHistory = [];

// Function to add a calculation to the history
function addToHistory(operand1, operand2, operator, result) {
  const calculation = {
    operand1,
    operand2,
    operator,
    result
  };
  calculationHistory.push(calculation);
}

// Function to display the history
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log("No calculations have been performed yet.");
    return;
  }
  console.log("Calculation History:");
  calculationHistory.forEach((calc, index) => {
    console.log(
      `${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`
    );
  });
}

// Simple operation functions
function add(a, b) {
  const result = a + b;
  addToHistory(a, b, "+", result);
  return result;
}

function subtract(a, b) {
  const result = a - b;
  addToHistory(a, b, "-", result);
  return result;
}

function multiply(a, b) {
  const result = a * b;
  addToHistory(a, b, "*", result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    const result = "Error: Division by zero";
    addToHistory(a, b, "/", result);
    return result;
  }
  const result = a / b;
  addToHistory(a, b, "/", result);
  return result;
}

// Example usage:
console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(10, 4));
console.log("Multiply:", multiply(6, 7));
console.log("Divide:", divide(20, 5));
console.log("Divide by zero:", divide(10, 0));

displayHistory();

