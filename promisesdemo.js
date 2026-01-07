//promises demo
const movierating = new Promise((resolve, reject) => {
  let rating = 5.0;
  if (rating > 4) {
    resolve("good movie");
  } else {
    reject("waste of time");
  }
});
//To call promise
movierating
  .then((result) => {
    //then is resolve case
    console.log(result);
  })
  .catch((result) => {
    //reject case
    console.log(result);
  });
