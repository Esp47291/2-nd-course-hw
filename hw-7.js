// ДЗ 7. Встроенные объекты

// ---------- Задание 1: 'js' в верхний регистр ----------
console.log('js'.toUpperCase()); // JS

// ---------- Задание 2: элементы, начинающиеся с заданной строки (без учёта регистра) ----------
function filterByStart(words, start) {
  const lowerStart = start.toLowerCase();
  return words.filter((word) => word.toLowerCase().startsWith(lowerStart));
}

console.log(filterByStart(['JavaScript', 'jQuery', 'Java', 'Python'], 'ja')); // ['JavaScript', 'Java']

// ---------- Задание 3: округление 32.58884 ----------
const value3 = 32.58884;
console.log(Math.floor(value3)); // 32 — до меньшего целого
console.log(Math.ceil(value3));  // 33 — до большего целого
console.log(Math.round(value3)); // 33 — до ближайшего целого

// ---------- Задание 4: минимум и максимум ----------
console.log(Math.min(52, 53, 49, 77, 21, 32)); // 21
console.log(Math.max(52, 53, 49, 77, 21, 32)); // 77

// ---------- Задание 5: случайное число от 1 до 10 ----------
function logRandomFromOneToTen() {
  console.log(Math.floor(Math.random() * 10) + 1);
}
logRandomFromOneToTen();

// ---------- Задание 6: массив случайных чисел от 0 до n, длина — n / 2 ----------
function getRandomArray(n) {
  const length = Math.floor(n / 2);
  const result = [];

  for (let i = 0; i < length; i++) {
    result.push(Math.floor(Math.random() * (n + 1))); // 0..n
  }
  return result;
}
console.log(getRandomArray(10)); // 5 чисел от 0 до 10

// ---------- Задание 7: случайное число в диапазоне [min, max] ----------
function getRandomInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(getRandomInRange(5, 15));

// ---------- Задание 8: текущая дата ----------
console.log(new Date());

// ---------- Задание 9: дата через 73 дня ----------
const currentDate = new Date();
const futureDate = new Date(currentDate);
futureDate.setDate(currentDate.getDate() + 73);
console.log(futureDate);

// ---------- Задание 10: форматирование даты ----------
function formatDate(date) {
  const weekDays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  const monthNames = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ];

  const pad = (value) => String(value).padStart(2, '0'); // 5 -> '05'

  const dateLine = `Дата: ${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()} — это ${weekDays[date.getDay()]}.`;
  const timeLine = `Время: ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

  return `${dateLine}\n${timeLine}`;
}
console.log(formatDate(new Date()));

// ======================= Игры для сайта =======================

// ---------- Игра «Угадай число» ----------
function playGuessNumber() {
  const secret = getRandomInRange(1, 100);

  while (true) {
    const answer = prompt('Угадай число от 1 до 100');
    if (answer === null) return; // нажали «Отмена»

    const guessNumber = Number(answer);
    if (isNaN(guessNumber)) {
      alert('Нужно ввести число');
      continue;
    }
    if (guessNumber === secret) {
      alert('Поздравляю, ты угадал!');
      return;
    }
    alert(guessNumber < secret ? 'Загаданное число больше' : 'Загаданное число меньше');
  }
}

// ---------- Игра «Простая арифметика» ----------
function playArithmetic() {
  const operators = ['+', '-', '*', '/'];
  const operator = operators[getRandomInRange(0, 3)];
  let first = getRandomInRange(1, 10);
  let second = getRandomInRange(1, 10);

  if (operator === '/') {
    first = second * getRandomInRange(1, 10); // делим нацело, без дробей
  }

  let correct;
  switch (operator) {
    case '+': correct = first + second; break;
    case '-': correct = first - second; break;
    case '*': correct = first * second; break;
    default:  correct = first / second; // '/'
  }
  const answer = prompt(`Сколько будет ${first} ${operator} ${second}?`);
  if (answer === null) return;

  alert(Number(answer) === correct ? 'Верно!' : `Ошибка. Правильный ответ: ${correct}`);
}

// ---------- Игра «Переверни текст» ----------
function playReverseText() {
  const text = prompt('Введите текст');
  if (text === null) return;

  alert(text.split('').reverse().join(''));
}

// Связь с сайтом: кнопки «Играть!» в блоках игр.
// Селекторы подстройте под свою вёрстку (id блоков и класс кнопок).
const gameHandlers = {
  '#guess-number': playGuessNumber,
  '#arithmetic': playArithmetic,
  '#text-reverse': playReverseText,
};

for (const selector in gameHandlers) {
  const button = document.querySelector(`${selector} .game-detail__button`);
  if (button) {
    button.addEventListener('click', gameHandlers[selector]);
  }
}
