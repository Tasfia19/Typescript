// arrow function ,normal function

// function add(num1, num2) {
//     return num1 + num2;
// }
function add(a: number, b: number): number {
	return a + b;
}

//arrow function

const addArrow = (a: number, b: number): number => a + b;

console.log(addArrow(5, 2));

//function with no return type
function printName(name: string): void {
	console.log(name);
}

//function with never return type
function throwError(message: string): never {
	throw new Error(message);
}

//function with method

//object =>function declare which is called method
const user = {
	name: "John",
	age: 30,
	greet(value: string): string {
		const a = this.name + value;
		return a;
	},
};
console.log(user.greet("Welcome to TypeScript!"));

//with loop which is also called callback function

const numbers: number[] = [1, 2, 3, 4, 5];

const sq: number[] = numbers.map((e: number) => e * e);
console.log(sq);
