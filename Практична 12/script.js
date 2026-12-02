"use strict";

// Завдання 1. Підключення JavaScript

console.log("JavaScript успішно підключено!");


// Завдання 2. Створення змінних різних типів

const name = "Андрій";
let age = 16;
const averageGrade = 10.5;
const isStudent = true;

let emptyVariable;
const nullVariable = null;
const bigNumber = 12345678901234567890n;
const uniqueId = Symbol("id");

console.log("Ім'я:", name, typeof name);
console.log("Вік:", age, typeof age);
console.log("Середній бал:", averageGrade, typeof averageGrade);
console.log("Студент:", isStudent, typeof isStudent);
console.log("Змінна без значення:", emptyVariable, typeof emptyVariable);
console.log("Null:", nullVariable, typeof nullVariable);
console.log("BigInt:", bigNumber, typeof bigNumber);
console.log("Symbol:", uniqueId, typeof uniqueId);


// Завдання 3. Перетворення типів даних

console.log("Завдання 3. Перетворення типів:");

function showConversion(value, result) {
    console.log(
        "Початкове значення:", value,
        "| Тип:", typeof value,
        "| Результат:", result,
        "| Тип результату:", typeof result
    );
}

showConversion("125", Number("125"));
showConversion("15.75", Number("15.75"));
showConversion(250, String(250));
showConversion(true, String(true));
showConversion("false", Boolean("false"));
showConversion(0, Boolean(0));
showConversion(1, Boolean(1));
showConversion(null, Number(null));
showConversion("45px", parseInt("45px"));
showConversion("12.5kg", parseFloat("12.5kg"));


// Завдання 4. Арифметичні операції

const firstString = "25";
const secondString = "5";

const firstNumber = Number(firstString);
const secondNumber = Number(secondString);

console.log("Сума:", firstNumber + secondNumber);
console.log("Різниця:", firstNumber - secondNumber);
console.log("Добуток:", firstNumber * secondNumber);

console.log('"25" + "5" =', "25" + "5");

// Результат "255", тому що оператор +
// об'єднує рядки, а не додає числа.


// Завдання 5. Дослідження перетворення типів

console.log("Завдання 5. Дослідження типів:");

console.log('Number("hello"):', Number("hello"));
console.log('Number(""):', Number(""));
console.log('Boolean("0"):', Boolean("0"));
console.log('Boolean(""):', Boolean(""));
console.log("String(null):", String(null));
console.log('"10" + 5:', "10" + 5);
console.log('"10" - 5:', "10" - 5);
console.log("typeof null:", typeof null);