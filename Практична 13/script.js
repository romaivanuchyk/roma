"use strict";

// ===== Завдання 1 =====
{
    const input = prompt("Введіть ціле число:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const number = Number(input);

        if (Number.isNaN(number) || !Number.isInteger(number)) {
            console.log("Потрібно ввести ціле число");
        } else if (number % 2 === 0) {
            console.log(`Число ${number} парне`);
        } else {
            console.log(`Число ${number} непарне`);
        }
    }
}


// ===== Завдання 2 =====
{
    const input = prompt("Введіть число:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const number = Number(input);

        if (Number.isNaN(number)) {
            console.log("Потрібно ввести число");
        } else if (number > 0) {
            console.log(`Число ${number} додатне`);
        } else if (number < 0) {
            console.log(`Число ${number} від'ємне`);
        } else {
            console.log("Це нуль");
        }
    }
}


// ===== Завдання 3 =====
{
    const input1 = prompt("Введіть перше число:");
    const input2 = prompt("Введіть друге число:");

    if (input1 === null || input2 === null ||
        input1.trim() === "" || input2.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const a = Number(input1);
        const b = Number(input2);

        if (Number.isNaN(a) || Number.isNaN(b)) {
            console.log("Потрібно ввести числа");
        } else if (a > b) {
            console.log(`Більше число: ${a}`);
        } else if (b > a) {
            console.log(`Більше число: ${b}`);
        } else {
            console.log("Числа рівні");
        }
    }
}


// ===== Завдання 4 =====
{
    const input = prompt("Введіть оцінку від 1 до 12:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const score = Number(input);

        if (!Number.isInteger(score) || score < 1 || score > 12) {
            console.log("Оцінка має бути цілим числом від 1 до 12");
        } else if (score <= 3) {
            console.log("Початковий рівень");
        } else if (score <= 6) {
            console.log("Середній рівень");
        } else if (score <= 9) {
            console.log("Достатній рівень");
        } else {
            console.log("Високий рівень");
        }
    }
}


// ===== Завдання 5 =====
{
    const input = prompt("Введіть номер місяця:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const month = Number(input);

        if (!Number.isInteger(month) || month < 1 || month > 12) {
            console.log("Такого місяця немає");
        } else if (month === 12 || month === 1 || month === 2) {
            console.log("Зима");
        } else if (month >= 3 && month <= 5) {
            console.log("Весна");
        } else if (month >= 6 && month <= 8) {
            console.log("Літо");
        } else {
            console.log("Осінь");
        }
    }
}


// ===== Завдання 6 =====
{
    const input = prompt("Введіть температуру повітря:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const t = Number(input);

        if (Number.isNaN(t)) {
            console.log("Потрібно ввести число");
        } else if (t < -10) {
            console.log("Дуже холодно, краще залишитися вдома");
        } else if (t >= -10 && t <= 0) {
            console.log("Зимова куртка, шапка й рукавиці");
        } else if (t > 0 && t <= 10) {
            console.log("Демісезонна куртка");
        } else if (t > 10 && t <= 20) {
            console.log("Светр або вітровка");
        } else {
            console.log("Футболка");
        }
    }
}


// ===== Завдання 7 =====
{
    const input = prompt("Введіть рік:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const year = Number(input);

        if (!Number.isInteger(year) || year <= 0) {
            console.log("Потрібно ввести правильний рік");
        } else {
            const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

            if (isLeap) {
                console.log(`${year} — високосний рік`);
            } else {
                console.log(`${year} — звичайний рік`);
            }
        }
    }
}


// ===== Завдання 8 =====
{
    const input = prompt("Введіть ваш вік:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const age = Number(input);

        if (!Number.isInteger(age) || age < 0) {
            console.log("Введіть правильний вік");
        } else {
            const isWeekend = confirm("Сьогодні вихідний?");
            const isStudent = confirm("Ви студент?");

            let price = isWeekend ? 200 : 150;

            if (age < 6) {
                price = 0;
            } else if ((age >= 6 && age <= 17) || age >= 60) {
                price *= 0.7;
            } else if (isStudent) {
                price *= 0.8;
            }

            console.log(`Вартість квитка: ${price} грн`);
        }
    }
}


// ===== Завдання 9 =====
{
    const correctLogin = "student";
    const correctPassword = "js2026";

    const login = prompt("Введіть логін:");

    if (login === null) {
        console.log("Вхід скасовано");
    } else if (login.trim() === "") {
        console.log("Логін не може бути порожнім");
    } else if (login.trim().toLowerCase() !== correctLogin) {
        console.log("Користувача не знайдено");
    } else {
        const password = prompt("Введіть пароль:");

        if (password === null) {
            console.log("Вхід скасовано");
        } else if (password === correctPassword) {
            console.log("Вітаємо, student!");
        } else {
            console.log("Неправильний пароль");
        }
    }
}


// ===== Завдання 10 =====
{
    const input1 = prompt("Введіть першу сторону трикутника:");
    const input2 = prompt("Введіть другу сторону трикутника:");
    const input3 = prompt("Введіть третю сторону трикутника:");

    if (input1 === null || input2 === null || input3 === null ||
        input1.trim() === "" || input2.trim() === "" || input3.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const a = Number(input1);
        const b = Number(input2);
        const c = Number(input3);

        if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) {
            console.log("Потрібно ввести числа");
        } else if (a <= 0 || b <= 0 || c <= 0) {
            console.log("Сторони мають бути додатними числами");
        } else if (a >= b + c || b >= a + c || c >= a + b) {
            console.log("Трикутник з такими сторонами не існує");
        } else {
            if (a === b && b === c) {
                console.log("Рівносторонній трикутник");
            } else if (a === b || a === c || b === c) {
                console.log("Рівнобедрений трикутник");
            } else {
                const isRight =
                    a ** 2 + b ** 2 === c ** 2 ||
                    a ** 2 + c ** 2 === b ** 2 ||
                    b ** 2 + c ** 2 === a ** 2;

                if (isRight) {
                    console.log("Різносторонній трикутник, прямокутний");
                } else {
                    console.log("Різносторонній трикутник");
                }
            }
        }
    }
}


// ===== Завдання 11 =====
{
    const inputCount = prompt("Введіть кількість товарів:");
    const inputSum = prompt("Введіть суму замовлення:");

    if (inputCount === null || inputSum === null ||
        inputCount.trim() === "" || inputSum.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const count = Number(inputCount);
        const sum = Number(inputSum);

        if (!Number.isInteger(count) || count < 0 ||
            Number.isNaN(sum) || sum < 0) {
            console.log("Введіть правильні значення");
        } else {
            let word;

            if (count % 10 === 1 && count % 100 !== 11) {
                word = "товар";
            } else if (
                count % 10 >= 2 &&
                count % 10 <= 4 &&
                !(count % 100 >= 12 && count % 100 <= 14)
            ) {
                word = "товари";
            } else {
                word = "товарів";
            }

            console.log(`У кошику ${count} ${word}`);
            console.log(`Доставка: ${sum >= 1000 ? "безкоштовна" : "80 грн"}`);
        }
    }
}


// ===== Завдання 12 =====
{
    // а) Правильний запис діапазону через &&.
    const age = 75;

    if (age >= 18 && age <= 60) {
        console.log("Робочий вік");
    }

    // б) Замість присвоєння = використовується порівняння ===.
    let role = "user";

    if (role === "admin") {
        console.log("Панель адміністратора");
    }

    // в) Перевіряємо кількість явно, щоб 0 було правильним значенням.
    const count = 0;

    if (count >= 0) {
        console.log(`На складі: ${count}`);
    } else {
        console.log("Кількість не вказано");
    }

    // г) Обидва повідомлення повинні бути всередині фігурних дужок.
    const isAdmin = false;

    if (isAdmin) {
        console.log("Доступ дозволено");
        console.log("Усі записи видалено");
    }

    // ґ) Гілки потрібно розташовувати від більшого значення до меншого.
    const score = 95;

    if (score >= 90) {
        console.log("Відмінно");
    } else if (score >= 75) {
        console.log("Добре");
    } else if (score >= 60) {
        console.log("Задовільно");
    }

    // д) Number повертає число, тому порівнюємо з числом 5.
    const answer = Number(prompt("Скільки буде 2 + 3?"));

    if (answer === 5) {
        console.log("Правильно!");
    }
}


// ===== Завдання 13 =====
{
    const age = 20;
    const hasTicket = true;

    console.log(!(age >= 18 && hasTicket));
    console.log(age < 18 || !hasTicket);

    const isWeekend = false;
    const isHoliday = false;

    console.log(!(isWeekend || isHoliday));
    console.log(!isWeekend && !isHoliday);

    const x = 15;

    console.log(!(x > 0 && x < 10));
    console.log(x <= 0 || x >= 10);

    const user = {
        age: 20,
        balance: 1500,
        isBlocked: false
    };

    const price = 1000;

    const isAdult = user.age >= 18;
    const canAfford = user.balance >= price;
    const isActive = !user.isBlocked;

    if (isAdult && canAfford && isActive) {
        console.log("Можна купити");
    }
}


// ===== Завдання 14 =====
{
    const inputWeight = prompt("Введіть вагу в кг:");
    const inputHeight = prompt("Введіть зріст у см:");

    if (inputWeight === null || inputHeight === null ||
        inputWeight.trim() === "" || inputHeight.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const weight = Number(inputWeight);
        const height = Number(inputHeight);

        if (Number.isNaN(weight) || weight < 20 || weight > 300) {
            console.log("Вага має бути від 20 до 300 кг");
        } else if (Number.isNaN(height) || height < 50 || height > 250) {
            console.log("Зріст має бути від 50 до 250 см");
        } else {
            const bmi = weight / (height / 100) ** 2;
            const result = bmi.toFixed(1);

            if (bmi < 18.5) {
                console.log(`ІМТ ${result} — недостатня вага`);
            } else if (bmi < 25) {
                console.log(`ІМТ ${result} — норма`);
            } else if (bmi < 30) {
                console.log(`ІМТ ${result} — надлишкова вага`);
            } else {
                console.log(`ІМТ ${result} — ожиріння`);
            }
        }
    }
}


// ===== Завдання 15 =====
{
    const inputX = prompt("Введіть координату x:");
    const inputY = prompt("Введіть координату y:");

    if (inputX === null || inputY === null ||
        inputX.trim() === "" || inputY.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const x = Number(inputX);
        const y = Number(inputY);

        if (Number.isNaN(x) || Number.isNaN(y)) {
            console.log("Потрібно ввести числа");
        } else if (x === 0 && y === 0) {
            console.log("Початок координат");
        } else if (x === 0) {
            console.log("Точка лежить на осі Y");
        } else if (y === 0) {
            console.log("Точка лежить на осі X");
        } else if (x > 0 && y > 0) {
            console.log("I чверть");
        } else if (x < 0 && y > 0) {
            console.log("II чверть");
        } else if (x < 0 && y < 0) {
            console.log("III чверть");
        } else {
            console.log("IV чверть");
        }
    }
}


// ===== Завдання 16 =====
{
    const inputWeight = prompt("Введіть вагу посилки в кг:");
    const inputZone = prompt("Введіть зону доставки (1, 2 або 3):");
    const inputSum = prompt("Введіть суму замовлення:");

    if (inputWeight === null || inputZone === null || inputSum === null ||
        inputWeight.trim() === "" || inputZone.trim() === "" || inputSum.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const weight = Number(inputWeight);
        const zone = Number(inputZone);
        const sum = Number(inputSum);

        if (Number.isNaN(weight) || weight < 0 || weight > 30) {
            console.log("Вага має бути від 0 до 30 кг");
        } else if (!Number.isInteger(zone) || zone < 1 || zone > 3) {
            console.log("Неправильна зона доставки");
        } else if (Number.isNaN(sum) || sum < 0) {
            console.log("Неправильна сума замовлення");
        } else {
            const isExpress = confirm("Потрібна термінова доставка?");

            let delivery;

            if (zone === 1) {
                delivery = 60;
            } else if (zone === 2) {
                delivery = 90;
            } else {
                delivery = 120;
            }

            if (weight > 2) {
                delivery += Math.ceil(weight - 2) * 10;
            }

            if (sum >= 2000 && !isExpress) {
                delivery = 0;
            } else if (isExpress) {
                delivery *= 1.5;
            }

            console.log(`Вартість доставки: ${delivery} грн`);
        }
    }
}


// ===== Завдання 17 =====
{
    const input = prompt("Введіть камінь, ножиці або папір:");

    if (input === null || input.trim() === "") {
        console.log("Введення скасовано або порожнє");
    } else {
        const player = input.trim().toLowerCase();

        if (player !== "камінь" && player !== "ножиці" && player !== "папір") {
            console.log("Неправильний вибір");
        } else {
            const random = Math.floor(Math.random() * 3);
            const computer = random === 0 ? "камінь" : random === 1 ? "ножиці" : "папір";

            console.log(`Ваш вибір: ${player}`);
            console.log(`Вибір комп'ютера: ${computer}`);

            if (player === computer) {
                console.log("Нічия");
            } else if (
                (player === "камінь" && computer === "ножиці") ||
                (player === "ножиці" && computer === "папір") ||
                (player === "папір" && computer === "камінь")
            ) {
                console.log("Ви перемогли");
            } else {
                console.log("Переміг комп'ютер");
            }

            // Вкладений тернарний оператор зручний для короткого вибору,
            // але складні умови краще записувати через if для читабельності.
        }
    }
}