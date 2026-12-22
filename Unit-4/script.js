const firstInput = document.getElementById("firstNumber");
const secondInput = document.getElementById("secondNumber");
const resultBox = document.getElementById("result");

function getNumbers() {
  const first = firstInput.value.trim();
  const second = secondInput.value.trim();

  if (first === "" || second === "") {
    resultBox.textContent = "Please enter both numbers.";
    return null;
  }
  return [Number(first), Number(second)];
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

function showResult(value) {
  resultBox.textContent = value === null ? "Cannot divide by zero." : `Result: ${value}`;
}

document.querySelectorAll("button[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const numbers = getNumbers();
    if (!numbers) return;

    const [a, b] = numbers;
    let answer;
    switch (button.dataset.operation) {
      case "add": answer = add(a, b); break;
      case "subtract": answer = subtract(a, b); break;
      case "multiply": answer = multiply(a, b); break;
      case "divide": answer = divide(a, b); break;
      default: return;
    }
    showResult(answer);
  });
});
