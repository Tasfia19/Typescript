//Array & Objects

//array of string
const names: string[] = ["mim", "rim", "dfgsd", "dsfdsf"];

//mix
const nameAndRolls: (string | number)[] = ["mim", 23, "rim", 9];

//
const num: [number, number] = [23, 45];

//tupple

const place: [string, string, number] = ["Dhaka", "Bangladesh", 1000];

//primitive type which is also called value type

let a = 10;
let b = a; // 'b' is given a completely new copy of the number 10

b = 20; // We change 'b'

console.log(a); // Output: 10 (The original is safe!)
console.log(b); // Output: 20

//Refrence type which is also called non-primitive type
let arr: string[] = ["mim", "rim", "dfgsd", "dsfdsf"];
let arr1: string[] = arr;

arr1.push("new name");
// console.log(arr);
// console.log(arr1);

//objectLiteral
const user: { name: string; age: number } = {
	name: "mim",
	age: 25,
};


//literal type
const userId: { name: "rim"; roll: number } = {
    name: "rim",
	roll: 23,
};
console.log(userId);