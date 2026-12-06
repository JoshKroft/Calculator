const display = document.querySelector(".display");
const number = document.querySelectorAll(".digit");
const operation = document.querySelectorAll(".operator")
const enter = document.querySelector(".enter")
const clear = document.querySelector(".clear")

let firstNumberModified = false
let operationModified = false
let firstNumber = 0;
let operator = "";
let secondNumber = 0;
let waitingForSecondNumber = false;
let resultDisplayed = false;


function add(a, b) {
    return a + b
}

function sub(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(a, b, c) {
    switch(b) {
        case "+":
            return add(a, c);
        case "-":
            return sub(a, c);
        case "*":
            return multiply(a, c);
        case "/":
            return divide(a, c);
        default:
            console.log("forgot operator")
            return undefined;
    }   
}



// Input numbers into the display
// First Number: Set the first number when the operator has been pressed 
// Second Number: Bring the display Text back to zero after the operation has been pressed
number.forEach((button) => {
    button.addEventListener('click', () => {
        const digit = button.textContent

        if (waitingForSecondNumber) {
            display.textContent = digit;
            waitingForSecondNumber = false;
        } else {
            display.textContent += digit;
        }

        if (!firstNumberModified) {
            firstNumber = display.textContent;
        } else if (operationModified) {
            secondNumber = display.textContent;
        }
    });
});

// Input the operator 
operation.forEach((button) => {
    button.addEventListener('click', () => {
        if (!firstNumberModified) {
            firstNumber = display.textContent;
            operator = button.textContent;
            operationModified = true;
            firstNumberModified = true;
            waitingForSecondNumber = true;
            display.textContent = "";
        } else if (firstNumberModified && operationModified) {
            const result = operate(Number(firstNumber), operator, Number(secondNumber));
                display.textContent = Math.round(result * 100) / 100;
                firstNumber = display.textContent;
                firstNumberModified = false;
                waitingForSecondNumber = true;
                operator = "";   
        }
    })
})

// Execute calculation
enter.addEventListener('click', () => {
    const result = operate(Number(firstNumber), operator, Number(secondNumber));
    display.textContent = Math.round(result * 100) / 100;
    firstNumber = display.textContent;
    firstNumberModified = false;
    operator = "";
})

// Clear Display and values
clear.addEventListener('click', () => {
    display.textContent = "";
    firstNumberModified = false
    operationModified = false
    firstNumber = 0;
    operator = "";
    secondNumber = 0;
    waitingForSecondNumber = false;
    resultDisplayed = false;
})