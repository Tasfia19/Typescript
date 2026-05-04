// Destructure

// Object Destructuring
const user = { name: { FirstName: "mim", middleName: "abc" }, age: 25 };

const {
	name: { FirstName },
} = user;

console.log(FirstName);

//ARRAY DESTRUCTURING
const numbers: number[] = [1, 2, 3, 4, 5];

const [A, BB, C] = numbers;

console.log(BB);
