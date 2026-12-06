const display = document.querySelector(".display");
const add = document.querySelector(".operator.add");
const subtract = document.querySelector(".operator.sub");
const multiply = document.querySelector(".operator.multiply");
const divide = document.querySelector(".operator.divide");
const number = document.querySelectorAll(".digit");

// Input numbers into the display
number.forEach((button) => {
    button.addEventListener('click', () => {
        const digit = button.textContent
        display.textContent = display.textContent === "0"
            ? digit
            : display.textContent + digit
    });
});

