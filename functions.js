//Functions in js
//function Message() {
//console.log("please close doors");
//}
//Message();

//function Sum(a, b) {
//console.log("Sum is :" + (a + b));
//}
//Sum(10, 20);

//function mulvalue(u, g) {
// return u * g;
//}
//let result = mulvalue(5, 10);
//console.log("Multiply:" + result);
//New function syntax in ES-6
//Arrow function
//const arrowDemo = () => {
//console.log("Arrow function demo");
//};
//arrowDemo();
//const arrowDemo = (a, b) => {
//console.log("Sum is:" + (a + b));
//};
//arrowDemo( 15, 5 );
//IN a simple way
//const arrowDemo = ( a, b ) => a + b;
//console.log( arrowDemo( 15, 120 ) );
//arrow function with return a value
//const mulnums = ( a, b ) => a * b;
//let res = mulnums( 5, 8 );
//console.log( "multiply is:" + res );
//arrow function
const arrow = (a, b, ...c) => {
  console.log("a value:", a);
  console.log("b value:", b);
  console.log("c value:", c);
};
arrow(10, 20, 30, 40, 60, 29);
//Rest parameter:c value: [ 30, 40, 60, 29 ]
//default parameter
const addnums = (a = 80, b) => {
  console.log("addnums:" + (a + b));
};
addnums(57);
