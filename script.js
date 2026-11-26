
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentInput = "0";
let previousInput = "";
let selectedOperator = null;
let shouldReset = false;

// Update calculator screen
function updateDisplay() {
    currentDisplay.textContent = currentInput;

    previousDisplay.textContent = selectedOperator
        ? previousInput + " " + selectedOperator
        : "";
}

// Add numbers
function addNumber(number) {
    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (number === "." && currentInput.includes(".")) return;

    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Select operator
function chooseOperator(operator) {
    if (selectedOperator && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    selectedOperator = operator;
    shouldReset = true;
    updateDisplay();
}

// Calculate result
function calculate() {
    if (!selectedOperator || shouldReset) return;

    const first = parseFloat(previousInput);
    const second = parseFloat(currentInput);
    let result;

    switch (selectedOperator) {
        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
            result = first * second;
            break;

        case "/":
            if (second === 0) {
                currentInput = "Cannot divide by zero";
                selectedOperator = null;
                previousInput = "";
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = first / second;
            break;

        case "%":
            result = first % second;
            break;
    }

    currentInput = String(
        Number.isFinite(result)
            ? Number(result.toPrecision(10))
            : "Error"
    );

    previousInput = "";
    selectedOperator = null;
    shouldReset = true;
    updateDisplay();
}

// Clear calculator
function clearCalculator() {
    currentInput = "0";
    previousInput = "";
    selectedOperator = null;
    shouldReset = false;
    updateDisplay();
}

// Delete last digit
function deleteNumber() {
    if (shouldReset) return;

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    updateDisplay();
}

// Handle button clicks
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            if (["+", "-", "*", "/", "%"].includes(value)) {
                chooseOperator(value);
            } else {
                addNumber(value);
            }
        }

        if (action === "clear") clearCalculator();
        if (action === "delete") deleteNumber();
        if (action === "calculate") calculate();
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        addNumber(key);
    } else if (["+", "-", "*", "/", "%"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    }
});

updateDisplay();

