// assignment 1
console.log(10 % 4); // 2
console.log(3 + 4 * 2);// 11
console.log((3 + 4) * 2);// 14
console.log("7" + 2);// "72"
console.log("7" - 2);// 5
console.log("10" / "2");// 5
console.log(2 + 2 + "2");// "42"
console.log("2" + 2 + 2);// "222"
console.log("3" == 3);// true
console.log("3" === 3);// false
console.log(false == 0);// true
console.log(Number(""));// 0
console.log(Number("7px"));// NaN
console.log(parseInt("7px"));// 7
console.log(parseFloat("3.5kg") + 1);// 4.5
console.log("4" * "5" - 1);// 19

console.log("");
//assignment 2
console.log(typeof ("5" + 3)); // string "53"
console.log(typeof ("5" - 3)); // number 2
console.log(typeof (5 > 3)); // boolean true
console.log(typeof Number("abc")); // number NaN
console.log(typeof "false"); // string "false"
console.log(typeof (10 % 3)); // number 1

console.log("");
// assignment 3 // find a bug in the following code and fix it
const price1 = "20";
const price2 = "15";
console.log(price1 + price2); // "2015"
console.log((price1 + price2) / 2); // 1007.5
console.log("");
//fixing the bug
console.log(Number(price1) + Number(price2)); // 35
console.log((Number(price1) + Number(price2)) / 2); // 17.5 
//done

console.log("");
//assignment 4 Breakout room-ები
const students = 47;
const roomSize = 6;
const leftoverStudents = students % roomSize; // 5
const fullRooms = (students - leftoverStudents) / roomSize; // 7

console.log(leftoverStudents, fullRooms); // 5, 7

console.log("");
//assignment 5 
let today = 2
let days = 25
let result = (today + days) % 7
console.log(result); // 6 sunday

let today1 = 0
let days1 = 100
let result1 = (today1 + days1) % 7
console.log(result1); // 2 wednesday

console.log("");
//assignment 6
const n = 84;
console.log(`isEven: ${n % 2 === 0}`);// true
console.log(`isOdd: ${n % 2 !== 0}`);// false
console.log(`divBy3: ${n % 3 === 0}`);// true
console.log(`divBy5: ${n % 5 === 0}`);// false
console.log(`divBy3and5: ${n % 3 === 0 && n % 5 === 0}`);// false
console.log(`lastDigit: ${n % 10}`);// 4

console.log("");
// change n to 45
const n1 = 45;
console.log(`isEven: ${n1 % 2 === 0}`);// false (changed)
console.log(`isOdd: ${n1 % 2 !== 0}`);// true (changed)
console.log(`divBy3: ${n1 % 3 === 0}`);// true (hasn't changed)
console.log(`divBy5: ${n1 % 5 === 0}`);// false (hasn't changed)
console.log(`divBy3and5: ${n1 % 3 === 0 && n1 % 5 === 0}`);// true (changed)
console.log(`lastDigit: ${n1 % 10}`);// 5 (changed)

console.log("");
//assignment 7
let minute = 135;
let hours = Math.floor(minute / 60); // 2
let remainingMinutes = minute % 60; // 15
console.log(hours + " სთ " + minute+ " წთ"); // 2 სთ 15 წთ

let seconds= 3725;
let hours1 = Math.floor(seconds / 3600); // 1
let remainingSeconds = seconds % 3600; // 125
let minutes = Math.floor(remainingSeconds / 60); // 2
let remainingSecondsFinal = remainingSeconds % 60; // 5
console.log(hours1 + " სთ " + minutes + " წთ " + remainingSecondsFinal + " წმ"); // 1 სთ 2 წთ 5 წმ

console.log("");
//assignment 8
const borrowTable = [
    { hasCard: true, hasDebt: true, canBorrow: true && !true }, // false
    { hasCard: true, hasDebt: false, canBorrow: true && !false }, // true
    { hasCard: false, hasDebt: true, canBorrow: false && !true },// false
    { hasCard: false, hasDebt: false, canBorrow: false && !false } // false
];

console.table(borrowTable); 

const enterTable  = [
    { hasTicket: true, isVIP: true, canEnter: true || true }, //true
    { hasTicket: true, isVIP: false, canEnter: true || false },//true
    { hasTicket: false, isVIP: true, canEnter: false || true },//true
    { hasTicket: false, isVIP: false, canEnter: false || false }//false
];

console.table(enterTable);


console.log("");
//assignment 9
//a
console.log((false ||true) && !false) // true
console.log((false ||true) && !true) //false
console.log((true ||false)&& !false)//true
console.log((false ||false)&& !false)//false

console.log("");

//b
console.log(true || false && false); // true
console.log((true || false) && false);//false
console.log(!true || true);//true
console.log(!(true || true));//false
// ბ ნაწილის პირველი ორი ხაზი განსხვავდება ფრჩხილებით, რაც განაპირობებს ბრძანების შესრულების თანმიმდევრობას.

