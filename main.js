const multiplyArrow = (a, b) => a * b;

const isEven = (number) => number % 2 === 0;

console.log(multiplyArrow(3, 4));
console.log(isEven(8));
console.log(isEven(7));

function countVowels(str) {
  const vowels = "аеёиоуыэюя";
  let count = 0;

  for (const letter of str) {
    if (vowels.includes(letter)) {
      count++;
    }
  }

  return count;
}

function reverseString(str) {
  return str.split("").reverse().join("");
}

function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}

function sumTo(n) {
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  return sum;
}

function createProduct(name, price) {
  return {
    name,
    price,
    currency: "сом",
  };
}

console.log(countVowels("Молоко"));
console.log(countVowels("Привет"));
console.log(countVowels("Арбуз"));

console.log(reverseString("hello"));
console.log(reverseString("JavaScript"));

console.log(factorial(5));
console.log(factorial(3));

console.log(sumTo(5));
console.log(sumTo(10));

console.log(createProduct("Книга", 500));

const products = [
  { name: "Ноутбук", price: 45000, inStock: true },
  { name: "Мышь", price: 800, inStock: false },
  { name: "Клавиатура", price: 2500, inStock: true },
  { name: "Монитор", price: 15000, inStock: true },
  { name: "Наушники", price: 3200, inStock: false }
];

console.log(products.map(p => p.name));
console.log(products.filter(p => p.inStock));
console.log(products.find(p => p.price > 10000));
console.log(products.reduce((sum, p) => sum + p.price, 0));
console.log(products.some(p => p.price < 1000));
console.log(products.map(({ name, price }) => ({ name, price })));
console.log(products.every(p => p.price > 500));
console.log(products.findIndex(p => p.name === "Монитор"));
console.log([...products].sort((a, b) => a.price - b.price));
console.log(products.filter(p => p.inStock).length);
console.log(products.map(p => `${p.name} — ${p.price} сом`));
console.log(products.reduce((max, p) => p.price > max.price ? p : max));
console.log(products.filter(p => p.inStock).reduce((sum, p) => sum + p.price, 0));
console.log(products.map(p => ({ ...p, price: p.price * 0.9 })));
console.log(products.some(p => p.name === "Клавиатура"));

const students = [
  { name: "Айгуль", grade: 85, active: true },
  { name: "Бек", grade: 42, active: false },
  { name: "Дана", grade: 91, active: true },
  { name: "Эрлан", grade: 67, active: true },
  { name: "Мария", grade: 38, active: false }
];

console.log(students.map(s => s.name));
console.log(students.filter(s => s.grade > 60));
console.log(students.find(s => s.grade < 50));
console.log(students.reduce((sum, s) => sum + s.grade, 0) / students.length);
console.log(students.some(s => !s.active));
console.log(students.every(s => s.grade > 30));
console.log(students.map(s => `${s.name}: ${s.grade} баллов`));
console.log(students.filter(s => s.active).length);
console.log(students.reduce((best, s) => s.grade > best.grade ? s : best));
console.log(students.filter(s => s.active).map(s => s.name));

const user = {
    id: 1,
    username: "coder_01",
    address: {city: "Бишкек", street: "Чуй 120"}
};

const {
    username,
    address: {city},
    country = "Кыргызстан"
} = user;

console.log(username);
console.log(city);
console.log(country);

function average(...numbers) {
    return numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
}

console.log(average(2, 4, 6));

const first = [1, 2, 3];
const second = [4, 5, 6];
const combined = [0, ...first, ...second];

console.log(combined);

const user1 = {
    id: 1,
    username: "coder_1",
    address: {city: "Бишкек", street:"Чуй 120"}
};

const userCopy = {...user, username: "coder_02"};

console.log(userCopy);
console.log(user);


const settings = { theme: "dark", fontSize: 16, notifications: true };

const jsonString = JSON.stringify(settings);
console.log(jsonString);

const parsedSettings = JSON.parse(jsonString);
console.log(parsedSettings.theme);

const settings1 = { theme: "dark", fontSize: 16, notifications: true };

localStorage.setItem("settings", JSON.stringify(settings));

const savedSettings = JSON.parse(localStorage.getItem("settings"));

console.log(savedSettings.fontSize);




















