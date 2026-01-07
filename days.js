let totalDays = 1000;

// calculate years
let years = Math.floor(totalDays / 365);
let remainingDays = totalDays % 365;

// calculate months
let months = Math.floor(remainingDays / 30);

// calculate daylet days = remainingDays % 30;

console.log("Years:", years);
console.log("Months:", months);
console.log("Days:", days);
