type CartItem = {
	name?: string;
	price: number;
	quantity?: number;
};

//Return the total cost (price * quantity).
const calculateTotal = ({ price, quantity = 4 }: CartItem): number => {
	return price * quantity;
};

// console.log(calculateTotal({ price: 2 }));

// prob-2

type Person = { name: string; age: number };
type JobDetails = { role: string; salary: number };

type Employee = Person & JobDetails;

const prof = {
	name: "tasfia",
	age: 22,
	role: "admin",
	salary: 300000,
};

const getProfile = (profile: Employee) => {
	return `Name:${profile.name} ,role:${profile.role} `;
};

// console.log(getProfile(prof))

// prob-3

type UserResponse = {
	info?: {
		address?: {
			zipCode?: string;
		};
	};
};
const user1: UserResponse = {
	info: {
		address: {
			zipCode: "4566",
		},
	},
};

const getZipCode = (user: UserResponse) => {
	return user.info?.address?.zipCode ?? "00000";
};
// console.log(getZipCode(user1));

// prob-4

let secretValue: unknown = "typescript is awesome";

const upperValue = secretValue as string;

// console.log(upperValue.toUpperCase());

//prob-5

const logLength = <T extends { length: number }>(input: T) => {
	return input.length;
};
// console.log(logLength("mimmmm"));

//prob-6

type prod = {
	id: number;
	name: string;
	price: number;
};

const product = { id: 101, name: "Keyboard", price: 50 };

const getProductProp = <T, P extends keyof T>(obj: T, key: P) => {
	return obj[key];
};

console.log(product.name);

//prob-7

const Colors = {
	Primary: "RED",
	Secondary: "BLUE",
} as const;

type ValidColor = (typeof Colors)[keyof typeof Colors];

const setColor = (c: ValidColor) => {
	if (Colors.Secondary === c) {
		return true;
	} else {
		return false;
	}
};
// console.log(setColor("RED"));


//prob-8

interface MyDocument {
	title: string;
	content: string;
	author: string;
}
type doc<T> = {
    readonly[key in keyof T]?: T[key];
}
const myDraft: doc<MyDocument> = { content: "Draft 1" };

// console.log(myDraft);


//prob-9

type DataType<T> = T extends any[] ? "Large" : "Small";

type Test1 = DataType<string[]>; // "Large"
type Test2 = DataType<number>; // "Small"

//prob-10
interface UserAccount {
	id: number;
	username: string;
	password: string;
}
type PublicUser = Omit<UserAccount, "password">;

    