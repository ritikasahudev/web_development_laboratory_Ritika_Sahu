
// Get input elements
let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");

// Get result element
let result = document.getElementById("result");

// Addition function
function addition() {
    let a = Number(num1.value);
    let b = Number(num2.value);

    result.innerHTML = "Result: " + (a + b);
}

// Subtraction function
function subtraction() {
    let a = Number(num1.value);
    let b = Number(num2.value);

    result.innerHTML = "Result: " + (a - b);
}

// Multiplication function
function multiplication() {
    let a = Number(num1.value);
    let b = Number(num2.value);

    result.innerHTML = "Result: " + (a * b);
}

// Division function
function division() {
    let a = Number(num1.value);
    let b = Number(num2.value);

    if (b === 0) {
        result.innerHTML = "Cannot divide by zero";
    }
    else {
        result.innerHTML = "Result: " + (a / b);
    }
}

// Add event listeners
document.getElementById("add")
    .addEventListener("click", addition);

document.getElementById("subtract")
    .addEventListener("click", subtraction);

document.getElementById("multiply")
    .addEventListener("click", multiplication);

document.getElementById("divide")
    .addEventListener("click", division);
