// ДЗ 6. Массивы

// ---------- Задание 1: выводим элементы до значения 10 включительно ----------
const array1 = [1, 5, 4, 10, 0, 3];

for (let i = 0; i < array1.length; i++) {
  console.log(array1[i]);
  if (array1[i] === 10) {
    break;
  }
}

// ---------- Задание 2: индекс значения 4 ----------
const array2 = [1, 5, 4, 10, 0, 3];
console.log(array2.indexOf(4)); // 2

// ---------- Задание 3: join через пробел ----------
const array3 = [1, 3, 5, 10, 20];
console.log(array3.join(' ')); // 1 3 5 10 20

// ---------- Задание 4: многомерный массив 3x3 из единиц ----------
const matrix = [];

for (let row = 0; row < 3; row++) {
  const innerRow = [];
  for (let col = 0; col < 3; col++) {
    innerRow.push(1);
  }
  matrix.push(innerRow);
}

console.log(matrix); // [[1, 1, 1], [1, 1, 1], [1, 1, 1]]

// ---------- Задание 5: добавляем 2, 2, 2 в конец ----------
const array5 = [1, 1, 1];
array5.push(2, 2, 2);
console.log(array5); // [1, 1, 1, 2, 2, 2]

// ---------- Задание 6: sort и удаление 'a' ----------
const array6 = [9, 8, 7, 'a', 6, 5];
array6.sort(); // числа и строка сортируются как строки: 5, 6, 7, 8, 9, 'a'
array6.pop();  // после сортировки 'a' оказывается последним — удаляем его
console.log(array6); // [5, 6, 7, 8, 9]

// ---------- Задание 7: угадай число из массива ----------
const array7 = [9, 8, 7, 6, 5];
const guess = Number(prompt('Угадайте число'));

if (array7.includes(guess)) {
  alert('Угадал');
} else {
  alert('Не угадал');
}

// ---------- Задание 8: перевернуть строку 'abcdef' ----------
const text8 = 'abcdef';
console.log(text8.split('').reverse().join('')); // fedcba

// ---------- Задание 9: «расплющить» двумерный массив ----------
const array9 = [[1, 2, 3], [4, 5, 6]];
console.log([...array9[0], ...array9[1]]); // [1, 2, 3, 4, 5, 6]

// ---------- Задание 10: сумма текущего и следующего элемента ----------
const array10 = [3, 5, 7, 2, 8];

for (let i = 0; i < array10.length - 1; i++) { // у последнего элемента нет следующего
  console.log(array10[i] + array10[i + 1]);
}

// ---------- Задание 11: квадраты чисел ----------
function getSquares(numbers) {
  return numbers.map((number) => number * number);
}
console.log(getSquares([1, 2, 3, 4])); // [1, 4, 9, 16]

// ---------- Задание 12: длины слов ----------
function getWordLengths(words) {
  return words.map((word) => word.length);
}
console.log(getWordLengths(['мама', 'мыла', 'раму'])); // [4, 4, 4]

// ---------- Задание 13: только отрицательные ----------
function getNegatives(numbers) {
  return numbers.filter((number) => number < 0);
}
console.log(getNegatives([1, -2, 3, -4, 5])); // [-2, -4]

// ---------- Задание 14: 10 случайных чисел (0–10) и чётные из них ----------
const randomArray14 = [];
for (let i = 0; i < 10; i++) {
  randomArray14.push(Math.floor(Math.random() * 11)); // 0..10
}
const evenArray14 = randomArray14.filter((number) => number % 2 === 0);

console.log(randomArray14);
console.log(evenArray14);

// ---------- Задание 15: среднее арифметическое 6 случайных чисел (1–10) ----------
const randomArray15 = [];
for (let i = 0; i < 6; i++) {
  randomArray15.push(Math.floor(Math.random() * 10) + 1); // 1..10
}
const sum15 = randomArray15.reduce((sum, number) => sum + number, 0);

console.log(randomArray15);
console.log(sum15 / randomArray15.length);

// ======================= Игра «Викторина» =======================
const quiz = [
  {
    question: 'Какой цвет небо?',
    options: ['1. Красный', '2. Синий', '3. Зеленый'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько дней в неделе?',
    options: ['1. Шесть', '2. Семь', '3. Восемь'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько у человека пальцев на одной руке?',
    options: ['1. Четыре', '2. Пять', '3. Шесть'],
    correctAnswer: 2,
  },
];

function playQuiz() {
  let correctCount = 0;

  for (const item of quiz) {
    const answer = Number(prompt(`${item.question}\n${item.options.join('\n')}`));
    if (answer === item.correctAnswer) {
      correctCount++;
    }
  }

  alert(`Правильных ответов: ${correctCount} из ${quiz.length}`);
}

// Связь с сайтом: вызываем игру по кнопке «Играть!» в блоке викторины.
// Селектор подстройте под свою вёрстку (id блока и класс кнопки).
const quizButton = document.querySelector('#quiz .game-detail__button');
if (quizButton) {
  quizButton.addEventListener('click', playQuiz);
}
