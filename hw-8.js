// ДЗ 8. Callback, setTimeout, setInterval

// ---------- Задание 1: сортировка людей по возрасту ----------
const peopleToSort = [
  { name: 'Глеб', age: 29 },
  { name: 'Анна', age: 17 },
  { name: 'Олег', age: 7 },
  { name: 'Оксана', age: 47 },
];

// колбэк для sort: если результат отрицательный, a ставится перед b
console.log(peopleToSort.sort((a, b) => a.age - b.age));

// ---------- Задание 2: собственная реализация filter ----------
function isPositive(number) {
  return number > 0;
}

function isMale(person) {
  return person.gender === 'male';
}

function filter(array, ruleFunction) {
  const result = [];

  for (const item of array) {
    // добавляем элемент, только если функция-правило вернула true
    if (ruleFunction(item)) {
      result.push(item);
    }
  }
  return result;
}

console.log(filter([3, -4, 1, 9], isPositive)); // [3, 1, 9]

const peopleToFilter = [
  { name: 'Глеб', gender: 'male' },
  { name: 'Анна', gender: 'female' },
  { name: 'Олег', gender: 'male' },
  { name: 'Оксана', gender: 'female' },
];

console.log(filter(peopleToFilter, isMale)); // Глеб и Олег

// ---------- Задание 3: 30 секунд, каждые 3 секунды выводим дату ----------
const dateTimerId = setInterval(() => {
  console.log(new Date());
}, 3000);

setTimeout(() => {
  clearInterval(dateTimerId);
  console.log('30 секунд прошло');
}, 30000);

// ---------- Задание 4: приветствие через 1 секунду ----------
function delayForSecond(callback) {
  setTimeout(callback, 1000);
}

delayForSecond(function () {
  console.log('Привет, Глеб!');
});

// ---------- Задание 5: исправляем порядок сообщений ----------
function delayForSecondTask5(cb) {
  setTimeout(() => {
    console.log('Прошла одна секунда');
    if (cb) { cb(); }
  }, 1000);
}

function sayHi(name) {
  console.log(`Привет, ${name}!`);
}

// Код выше менять нельзя.
// Ошибка: sayHi('Глеб') вызывалась сразу, а в delayForSecondTask5 передавался её результат (undefined).
// Нужно передать саму функцию, которую вызовут позже, — оборачиваем вызов в стрелочную функцию:
delayForSecondTask5(() => sayHi('Глеб'));

// ======================= Игра «Камень, ножницы, бумага» =======================
function playRockPaperScissors() {
  const choices = ['камень', 'ножницы', 'бумага'];

  const userAnswer = prompt('Ваш выбор: камень, ножницы или бумага?');
  if (userAnswer === null) return; // нажали «Отмена»

  const userChoice = userAnswer.trim().toLowerCase();
  if (!choices.includes(userChoice)) {
    alert('Нужно ввести: камень, ножницы или бумага');
    return;
  }

  // случайный индекс от 0 до 2
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];

  let result;
  if (userChoice === computerChoice) {
    result = 'Ничья';
  } else if (
    (userChoice === 'камень' && computerChoice === 'ножницы') ||
    (userChoice === 'ножницы' && computerChoice === 'бумага') ||
    (userChoice === 'бумага' && computerChoice === 'камень')
  ) {
    result = 'Вы победили!';
  } else {
    result = 'Вы проиграли';
  }

  alert(`Ваш выбор: ${userChoice}\nВыбор компьютера: ${computerChoice}\n${result}`);
}

// Связь с сайтом: кнопка «Играть!» в блоке игры.
// Селектор подстройте под свою вёрстку (id блока и класс кнопки).
const rpsButton = document.querySelector('#rps .game-detail__button');
if (rpsButton) {
  rpsButton.addEventListener('click', playRockPaperScissors);
}
