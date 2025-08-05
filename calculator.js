let currentInput = "";
let previousInput = "";
let operator = null;

const display = document.getElementById("display");

function updateDisplay(value) {
    display.innerText = value;
}

function appendNumber(number) {
    currentInput += number.toString();
    updateDisplay(currentInput);
}

function clearDisplay() {
    currentInput = "";
    previousInput = "";
    operator = null;
    updateDisplay("00");
}

function chooseOperator(op) {
    if (currentInput === "") return;

    if (previousInput !== "") {
        compute();
    }

    operator = op;
    previousInput = currentInput;
    currentInput = "";
}

function compute() {
    if (previousInput === "" || currentInput === "") return;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = prev + curr;
            break;
        case "-":
            result = prev - curr;
            break;
        case "×":
        case "*":
            result = prev * curr;
            break;
        case "÷":
        case "/":
            result = curr === 0 ? "Error" : prev / curr;
            break;
        default:
            return;
    }

    updateDisplay(result);
    currentInput = result.toString();
    previousInput = "";
    operator = null;
}

// Ensure event listeners are properly attached after DOM loads
document.addEventListener("DOMContentLoaded", function () {
    // Operator Buttons
    document.querySelectorAll(".operator").forEach(button => {
        const op = button.innerText;

        if (op === "=") {
            button.addEventListener("click", compute);
        } else {
            button.addEventListener("click", () => chooseOperator(op));
        }
    });

    // Function button (Clear)
    document.querySelector(".function").addEventListener("click", clearDisplay);
});