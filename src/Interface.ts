//interface uses only in object types

interface User {
	name: string;
	age: number;
	isAdmin: boolean;
}

const user: User = {
	name: "John",
	age: 30,
	isAdmin: true,
};

interface Person extends User {
	role: "admin" | "user" | "guest";
}

const person: Person = {
	name: "Alice",
	age: 25,
	isAdmin: false,
	role: "user",
};

//array & function

//with type alias
type Adda = (a: number, b: number) => number;
const adda: Adda = (a, b) => a + b;
console.log(adda(5, 10)); // Output: 15

//with interface
interface IAdd {
	(a: number, b: number): number;
}
const add: IAdd = (a, b) => a + b;
console.log(add(5, 10));



//index signature type alias
type arr = string[];

const names: arr = ["Alice", "Bob", "Charlie"];
console.log(names[1]); // Output: Bob


//index signature with interface
interface IArray {
	[index: number]: string;
}

const friends: IArray = ["Alice", "Bob", "Charlie"];
console.log(friends[0]); // Output: Alice
