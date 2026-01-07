// Basic simple function to print name and age
function Nameprint() {
  const name = "Macharla sowmya";
  const age = 21;
  console.log(`My name is ${name} and my age is ${age}`);
}
Nameprint();

// Arrow function to print age and name
const App = () => {
  const name = "Macharla sowmya";
  const age = 21;
  console.log(`My name is ${name} and my age is ${age}`);
};
App();

// Math examples separated into blocks so we can reuse variable names
{
  const nums = [1, 2, 3, 4];
  function double(n) {
    return n * 2;
  }
  const result = nums.map(double);
  console.log(result);
}

{
  const nums = [1, 2, 3, 4];
  const result = nums.map((n) => n * 2);
  console.log(result);
}

{
  const nums = [1, 2, 3, 4];
  const result = nums.map((n) => ({ val: n, square: n * n }));
  console.log(result);
}
//filter using evennumbers
//map => same length, changed data
//filter => data will be returned based on conditions
const nums = [1, 2, 3, 4];
function isEven(n) {
  return n % 2 === 0;
}
const result = nums.filter(isEven);
console.log(result);
//filter using dictionery
const users = [{ name: "A", age: 17, name: "B", age: 21, name: "C", age: 19 }];
const results = users.filter((u) => u.age >= 18);
console.log(results);
//reduce => reducing to single value
const nums1 = [1, 2, 3, 4];
function sum(a, n) {
  return a + n;
}
const result2 = nums1.reduce(sum, 0);
console.log(result2);
//using on number as a same
const nums2 = [1, 1, 1];
function sum(a, n) {
  return a + n;
}
const result1 = nums2.reduce(sum, -3);
console.log(result1);
// chaining method
const students = [
  { name: "A", marks: 40 },
  { name: "B", marks: 70 },
  { name: "C", marks: 90 },
];
const total = students
  .filter((s) => s.marks >= 50)
  .map((s) => s.marks)
  .reduce((sum, n) => sum + n, 0);
console.log(total);
//attendence using chaining
const students3 = [
  { name: "A", marks: 40, attendance: 20 },
  { name: "B", marks: 70, attendance: 30 },
  { name: "C", marks: 90, attendance: 40 },
];

const total2 = students
  .filter((s) => s.marks >= 50)
  .map((s) => s.marks)
  .reduce((sum, m) => sum + m, 0);

console.log(total2);
//attendence problem
const students6 = [
  { name: "A", marks: 40, attendance: 20 },
  { name: "B", marks: 70, attendance: 30 },
  { name: "C", marks: 90, attendance: 40 },
];

const total4 = students6.filter((s) => s.attendance >= 20);
console.log(total4);

const total5 = students6.filter((s) => s.attendance >= 30);
console.log(total5);
