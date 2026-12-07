// ДЗ 3. Условное ветвление

// ---------- Задание 1: проверка пароля ----------
let password = 'qwerty123';
let enteredPassword = prompt('Введите пароль');

if (enteredPassword === password) {
  alert('Пароль введен верно');
} else {
  alert('Пароль введен неправильно');
}

// ---------- Задание 2: 0 < c < 10 (оператор &&) ----------
let c = 2;

if (c > 0 && c < 10) {
  console.log('Верно');
} else {
  console.log('Неверно');
}

// Проверка на значениях 0, 10, -3, 2 (меняем c и запускаем ту же проверку)
for (const testC of [0, 10, -3, 2]) {
  console.log(`c = ${testC}:`, testC > 0 && testC < 10 ? 'Верно' : 'Неверно');
}

// ---------- Задание 3: одна из переменных больше 100 (оператор ||) ----------
let d = 50;
let e = 120;

if (d > 100 || e > 100) {
  console.log('Верно');
} else {
  console.log('Неверно');
}

// ---------- Задание 4: преобразование типов ----------
let a = '2';
let b = '3';
// Код выше менять нельзя. Строки '2' и '3' нужно превратить в числа:
alert(Number(a) + Number(b)); // 5

// ---------- Задание 5: сезон по номеру месяца (switch) ----------
let monthNumber = 12;

if (monthNumber < 1 || monthNumber > 12) {
  // некорректный номер месяца — программа дальше не выполняется
  console.log('Номер месяца должен быть от 1 до 12');
} else {
  switch (monthNumber) {
    case 12:
    case 1:
    case 2:
      console.log('зима');
      break;
    case 3:
    case 4:
    case 5:
      console.log('весна');
      break;
    case 6:
    case 7:
    case 8:
      console.log('лето');
      break;
    default: // 9, 10, 11
      console.log('осень');
  }
}

// ======================= Дополнительные задания =======================

// ---------- Доп. 1: чётное / нечётное ----------
let userNumber = Number(prompt('Пожалуйста, введите любое число'));

if (isNaN(userNumber)) {
  alert('Это не число');
} else if (userNumber % 2 === 0) {
  alert('Число четное');
} else {
  alert('Число нечетное');
}

// ---------- Доп. 2: iOS или Android ----------
let clientOS = 0; // 0 — iOS, 1 — Android

if (clientOS === 0) {
  console.log('Установите версию приложения для iOS по ссылке');
} else if (clientOS === 1) {
  console.log('Установите версию приложения для Android по ссылке');
}

// ---------- Доп. 3: ОС + год выпуска телефона ----------
let clientOS3 = 1; // 0 — iOS, 1 — Android
let clientDeviceYear = 2015;
let osName = clientOS3 === 0 ? 'iOS' : 'Android';

// вложенность не больше двух уровней
if (clientDeviceYear < 2015) {
  console.log(`Установите облегченную версию приложения для ${osName} по ссылке`);
} else {
  console.log(`Установите версию приложения для ${osName} по ссылке`);
}
