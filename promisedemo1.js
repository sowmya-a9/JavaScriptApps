//promises demo
const bubble_shooter = new Promise((resolve, reject) => {
  let randomNum = Math.floor(Math.random() * 10) + 1;
  if (randomNum >= 5) {
    resolve("good score");
  } else {
    reject("bad score");
  }
});
//to call promises
bubble_shooter
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
