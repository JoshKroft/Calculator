const display = document.querySelector(".display");
const number = document.querySelectorAll(".digit");

let firstNumber = 0;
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
            add(a, c)
            break;
        case "-":
            sub(a, c)
            break;
        case "*":
            multiply(a, c)
            break;
        case "/":
            divide(a, c)
            break;
        default:
            console.log("forgot operator")
            break;
    }   
}

// Input numbers into the display
// number.forEach((button) => {
//     button.addEventListener('click', () => {
//         const digit = button.textContent
//         display.textContent = display.textContent === "0"
//             ? digit
//             : display.textContent + digit
//     });
// });

