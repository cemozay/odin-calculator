let currentInput = "0";
let previousInput = null;
let operator = null;
let waitingForNewOperand = false;

const display = document.getElementById("display");

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Error: Can't divide by zero!";
  }
  return a / b;
}

function operate(operator, a, b) {
  a = parseFloat(a);
  b = parseFloat(b);

  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "×":
      return multiply(a, b);
    case "÷":
      return divide(a, b);
    default:
      return b;
  }
}

function updateDisplay() {
  display.textContent = currentInput;

  if (currentInput.length > 6) {
    display.style.fontSize = "2.5rem";
  } else if (currentInput.length > 8) {
    display.style.fontSize = "2rem";
  } else {
    display.style.fontSize = "3rem";
  }
}

function appendNumber(number) {
  if (waitingForNewOperand) {
    currentInput = number;
    waitingForNewOperand = false;
  } else {
    if (currentInput === "0") {
      currentInput = number;
    } else {
      currentInput += number;
    }
  }
  updateDisplay();
}

function appendDecimal() {
  if (waitingForNewOperand) {
    currentInput = "0.";
    waitingForNewOperand = false;
  } else if (currentInput.indexOf(".") === -1) {
    currentInput += ".";
  }
  updateDisplay();
}

function clearAll() {
  currentInput = "0";
  previousInput = null;
  operator = null;
  waitingForNewOperand = false;

  document.querySelectorAll(".btn-operator").forEach((btn) => {
    btn.classList.remove("active");
  });

  updateDisplay();
}

function toggleSign() {
  if (currentInput !== "0") {
    if (currentInput.startsWith("-")) {
      currentInput = currentInput.substring(1);
    } else {
      currentInput = "-" + currentInput;
    }
    updateDisplay();
  }
}

function percentage() {
  currentInput = (parseFloat(currentInput) / 100).toString();
  updateDisplay();
}

function setOperator(nextOperator) {
  const inputValue = parseFloat(currentInput);

  document.querySelectorAll(".btn-operator").forEach((btn) => {
    btn.classList.remove("active");
  });

  const operatorButton = document.querySelector(
    `[data-operator="${nextOperator}"]`
  );
  if (operatorButton && nextOperator !== "=") {
    operatorButton.classList.add("active");
  }

  if (previousInput === null) {
    previousInput = inputValue;
  } else if (operator && !waitingForNewOperand) {
    const result = operate(operator, previousInput, inputValue);

    if (typeof result === "string" && result.includes("Error")) {
      currentInput = result;
      previousInput = null;
      operator = null;
      waitingForNewOperand = true;
      updateDisplay();
      return;
    }

    const roundedResult = Math.round(result * 100000000) / 100000000;
    currentInput = roundedResult.toString();
    previousInput = roundedResult;
  }

  waitingForNewOperand = true;
  operator = nextOperator;
  updateDisplay();
}

function calculate() {
  if (operator && previousInput !== null && !waitingForNewOperand) {
    const inputValue = parseFloat(currentInput);
    const result = operate(operator, previousInput, inputValue);

    if (typeof result === "string" && result.includes("Error")) {
      currentInput = result;
      previousInput = null;
      operator = null;
      waitingForNewOperand = true;
      updateDisplay();
      return;
    }

    const roundedResult = Math.round(result * 100000000) / 100000000;
    currentInput = roundedResult.toString();
    previousInput = null;
    operator = null;
    waitingForNewOperand = true;

    document.querySelectorAll(".btn-operator").forEach((btn) => {
      btn.classList.remove("active");
    });

    updateDisplay();
  }
}

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    appendNumber(key);
  } else if (key === "." || key === ",") {
    appendDecimal();
  } else if (key === "+") {
    setOperator("+");
  } else if (key === "-") {
    setOperator("-");
  } else if (key === "*") {
    setOperator("×");
  } else if (key === "/") {
    event.preventDefault();
    setOperator("÷");
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Escape" || key === "c" || key === "C") {
    clearAll();
  } else if (key === "Backspace") {
    clearAll();
  }
});

updateDisplay();
