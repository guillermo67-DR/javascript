function greetStudent(name) {
    console.log(`Hello, ${name}!`);
}

function addNumbers(num1, num2) {
    return num1 * num2;
}

function isAdult(age) {
    return age >= 18;
}

greetStudent("Alice");

const multiplicationResult = addNumbers(5, 4);
console.log(`Result of addNumbers(5, 4): ${multiplicationResult}`);

const checkAdult1 = isAdult(20);
const checkAdult2 = isAdult(16);
console.log(`Result of isAdult(20): ${checkAdult1}`);
console.log(`Result of isAdult(16): ${checkAdult2}`);