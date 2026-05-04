//ALias

//object type alias
type User = {
	name: string;
	age: number;
};

const user: User = {
	name: "mim",
	age: 25,
};

//function type alias
type Add = (a: number, b: number) => number;
const add: Add = (a, b) => a + b;
console.log(add(5, 2));
