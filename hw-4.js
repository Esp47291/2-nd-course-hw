// ДЗ 4. Циклы

// ---------- Задание 1: два раза «Привет» ----------
for (let i1 = 0; i1 < 2; i1++) {
  console.log('Привет');
}

// ---------- Задание 2: цифры от 1 до 5 ----------
for (let i2 = 1; i2 <= 5; i2++) {
  console.log(i2);
}

// ---------- Задание 3: числа от 7 до 22 ----------
for (let i3 = 7; i3 <= 22; i3++) {
  console.log(i3);
}

// ---------- Задание 4: объект с зарплатами, цикл for-in ----------
const obj = {
  'Коля': '200',
  'Вася': '300',
  'Петя': '400',
};

for (const name in obj) {
  console.log(`${name} — зарплата ${obj[name]} долларов`);
}

// ---------- Задание 5: делим 1000 на 2, пока результат не станет меньше 50 ----------
let n = 1000;
let num = 0; // количество итераций

while (n >= 50) {
  n = n / 2;
  num++;
}

console.log(n);   // 31.25
console.log(num); // 5

// ---------- Задание 6: отчёт по пятницам ----------
const firstFriday = 3; // номер первой пятницы месяца (число от 1 до 7)
const daysInMonth = 31;

for (let day = firstFriday; day <= daysInMonth; day += 7) {
  console.log(`Сегодня пятница, ${day}-е число. Необходимо подготовить отчет.`);
}

// ======================= Дополнительные задания =======================

// ---------- Доп. 1: вычитаем 7 из 100, пока результат не станет меньше 0 ----------
let k = 100;
let iterations = 0;

while (k >= 0) {
  k -= 7;
  iterations++;
}

console.log(k);          // -5
console.log(iterations); // 15

// ---------- Доп. 2: месяцы и их номера ----------
const months = [
  'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
  'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь',
];

for (let m = 0; m < months.length; m++) {
  console.log(`${months[m]} — ${m + 1}-й месяц`);
}

// ---------- Доп. 3: объект «книга» ----------
const book = {
  'название': 'Мастер и Маргарита',
  'автор': 'Михаил Булгаков',
  'год издания': 1967,
  'жанр': 'роман',
};

for (const property in book) {
  console.log(`${property}: ${book[property]}`);
}

// ---------- Доп. 4: минимальное число в массиве из 10 случайных ----------
const randomNumbers = [];
for (let r = 0; r < 10; r++) {
  randomNumbers.push(Math.floor(Math.random() * 100));
}

let minNumber = randomNumbers[0];
for (let r = 1; r < randomNumbers.length; r++) {
  if (randomNumbers[r] < minNumber) {
    minNumber = randomNumbers[r];
  }
}

console.log('Массив:', randomNumbers);
console.log('Минимальное число:', minNumber);
