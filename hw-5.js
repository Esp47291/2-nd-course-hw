// ДЗ 5. Функции

// ---------- Задание 1: меньшее из двух чисел ----------
function getMin(x, y) {
  return x < y ? x : y; // если числа равны, вернётся y (то же значение)
}

console.log(getMin(8, 4)); // 4
console.log(getMin(6, 6)); // 6

// ---------- Задание 2: чётное / нечётное ----------
function checkEvenOdd(n) {
  if (n % 2 === 0) {
    return 'Число четное';
  }
  return 'Число нечетное';
}

console.log(checkEvenOdd(4)); // Число четное
console.log(checkEvenOdd(7)); // Число нечетное

// ---------- Задание 3: квадрат числа ----------
// 3.1 — выводит квадрат в консоль
function printSquare(n) {
  console.log(n * n);
}

// 3.2 — возвращает квадрат, чтобы значение можно было использовать дальше
function getSquare(n) {
  return n * n;
}

printSquare(5);                  // 25
const squareOfSix = getSquare(6); // 36
console.log(squareOfSix + 1);     // 37 — значение можно использовать

// ---------- Задание 4: приветствие по возрасту ----------
function correctAge(age) {
  const ageNumber = Number(age);

  if (ageNumber < 0) {
    return 'Вы ввели неправильное значение';
  } else if (ageNumber <= 12) {
    return 'Привет, друг!';
  } else {
    return 'Добро пожаловать!';
  }
}

alert(correctAge(prompt('Сколько вам лет?')));

// ---------- Задание 5: произведение двух чисел с проверкой ----------
function multiplyNumbers(a, b) {
  const first = Number(a);
  const second = Number(b);

  if (isNaN(first) || isNaN(second)) {
    return 'Одно или оба значения не являются числом';
  }
  return first * second;
}

console.log(multiplyNumbers(3, 4));   // 12
console.log(multiplyNumbers(3, 'a')); // Одно или оба значения не являются числом

// ---------- Задание 6: куб числа ----------
function getCube() {
  const value = prompt('Введите число');
  const number = Number(value);

  if (value === null || value.trim() === '' || isNaN(number)) {
    return 'Переданный параметр не является числом';
  }
  return `${number} в кубе равняется ${number ** 3}`;
}

alert(getCube()); // проверьте для чисел от 0 до 10

// ---------- Задание 7: два круга ----------
const circle1 = {
  radius: 5,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  },
};

const circle2 = {
  radius: 10,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  },
};

console.log(circle1.getArea(), circle1.getPerimeter());
console.log(circle2.getArea(), circle2.getPerimeter());
