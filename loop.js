//for (let i = 1; i <= 10; i++) {
//console.log("ivalue" + i);
//}
//let i = 0;
//while ( i >= 0 ) {
//  console.log( "ivalue" + i );
//i++
//}

//let k = 1;
//do {
//console.log("kvalue" + k);
//k++;
//} while ( k >= 10 );
//loops in advanved js(ES-15)
//Forin and Forof
//these loops are used to get data from iterables(array,object,string)
//let pnames = ["realme", "samsung", "LG", "redmi"];
//for (let names of pnames) {
// console.log(names);
//}
//let empinfo = {
//eid: 1001,
//ename: "Sowmya",
//esalary: 60000,
//};
//for (let info in empinfo) {
//console.log(empinfo[info]);
//}
let s = "vignan";
for (let i in s) {
  console.log(s[i]);
}
