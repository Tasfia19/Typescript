//dynamically generalized

//

type Generic<value> = Array<value>;
//type GenericArray<T> = Array<T>;

//const friends: string[] = ["mim", "rim"];
const friends: Generic<string> = ["mim", "rim"];
const num: Generic<Number> = [1, 2, 3];
const bol: Generic<boolean> = [true, false];

//tupple generics
type Corordinate<X, Y> = [X, Y];

const point1: Corordinate<number, number> = [10, 20];
const point2: Corordinate<string, string> = ["10", "20"];
const point3: Corordinate<number, string> = [10, "20"];

//array of objects

type GenericArray<T> = Array<T>;

//generics with type alias
type user = {
	name: string;
	age: number;
};

// object type with generics
const userList: GenericArray<user> = [
	{
		name: "mim",
		age: 25,
	},
	{
		name: "rim",
		age: 25,
	},
];

//interface

interface Developer {
	name: string;
	age: number;
}

const developer: Developer = {
	name: "mim",
	age: 25,
};

//with generics
interface Dev1<T> {
	name: string;
	age: number;
	mobile: T;
}
interface phone {
	brand: string;
	model: number;
}

const dev1: Dev1<phone> = {
	name: "mim",
	age: 25,
	mobile: {
		brand: "samsung",
		model: 3,
	},

};
console.log(dev1);


interface Dev<T, x> {
// interface Dev<T, x=null> {
	name: string;
	age: number;
	mobile: T;
	bike?: x;
}
interface phone {
	brand: string;
	model: number;
}
interface ride {
	noOfBike: number;
}

const dev: Dev<phone, ride> = {
	name: "mim",
	age: 25,
	mobile: {
		brand: "samsung",
		model: 3,
	},
	bike: {
		noOfBike: 3,
	},
};
console.log(dev);
