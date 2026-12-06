const display = document.querySelector(".display");
const number = document.querySelectorAll(".digit");

let firstNumber = 0;
let operator = "";
let secondNumber = 0;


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
number.forEach((button) => {
    button.addEventListener('click', () => {
        const digit = button.textContent
        display.textContent = display.textContent === "0"
            ? digit
            : display.textContent + digit
        firstNumber = display.textContent
    });
});

