//async and await demo
const movieresult = () => {
  return new Promise((resolve, reject) => {
    let rating = 3.0;
    if (rating > 4) {
      resolve("good movie");
    } else {
      reject("waste of time");
    }
  });
};
//to call promise async and await
const result = async () => {
  try {
    const res = await movieresult();
    console.log(res);
  } catch (error) {
    console.log(error);
  }
};
result();
