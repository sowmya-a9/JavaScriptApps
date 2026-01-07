//with closer
const counterResult = (() => {
  let counter = 0;
  return function () {
    counter += 1;
    return counter;
  };
})(); //self invoke
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
