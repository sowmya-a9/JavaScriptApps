//datatypes in js
var empid = 2001;
console.log(typeof empid); //number
var esalary = 49000.99;
console.log(typeof esalary);//number
var emobilenumber = 9885645252;
console.log(typeof emobilenumber);//number
var ename = "Sowmya";
console.log( typeof ( ename ) );//String
var peremp = false;
console.log( typeof ( peremp ) );//Boolean
var pf = null;
console.log( typeof ( pf ) );//object
var si;
console.log( typeof ( si ) );//undefined
var empdesg = ["hr","developer","manager"];
console.log( typeof ( empdesg ) );//object
var customerinfo = { cid: 1001, cname: "sowmya", cadd: "guntur" };
console.log( typeof ( customerinfo ) );//object
//ES-6 New datatype:
var tscturnover = BigInt( 24455556667888789909655435467897867675436578797635689098767543123345 );
console.log( typeof (tcsturnover ) );
var pname = symbol( "realme" );
var pname1 = symbol( "realme" );
//console.log( typeof ( pname ) );
console.log( pname === pname1 );
