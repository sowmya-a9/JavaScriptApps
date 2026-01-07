//object in js
const MovieInfo = {
  moviename: "Akanda2",
  heroname: "Balayya",
  director: "boyapati",
};
//How to get
console.log(MovieInfo.director);
console.log(MovieInfo["heroname"]);
for (let info in MovieInfo) {
  console.log(MovieInfo[info]);
}
//ES6+  new features
//Object.keys
Object.keys(MovieInfo).forEach((key) => {
  console.log(key);
});
//To Get only values
//object.values
Object.values(MovieInfo).forEach((val) => {
  console.log(val);
});
//to get key and values
//object.entries
Object.entries(MovieInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});
// for of
for (let [info, infovalue] of Object.entries(MovieInfo)) {
  console.log(info + " " + infovalue);
}
//nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const placedorder = {
  products: [
    { pid: 1234, pname: "drone", price: 10000 },
    { pid: 2345, pname: "AC", price: 3000 },
  ],
  shippingaddress: {
    area: "vadlamudi",
    street: "vignan",
    pincode: 522213,
  },
  userinfo: {
    uid: 1002,
    uname: "sujesh",
  },
};
console.log(placedorder.userinfo.uname);
console.log(placedorder.shippingaddress.area);
console.log(placedorder.products[0]);
