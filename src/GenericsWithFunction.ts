//GenericsWithFunction.ts

//normal
const CreateArrayWithStrings = (value: string) => [value];
const CreateArrayWithNumber = (value: Number) => [value];

const CreateArrayWithUserObjects = (value: { id: number; name: string }) => [
	value,
];

//now using generic

const GenericArr = <T>(value: T) => [value];

//also can be written with return function

// const GenericArr1 = <T>(value: T) => {
// 	return [value];
// };
// const arrString = CreateArrayWithStrings("apple");
// const arrNumber = CreateArrayWithNumber(222);

const arrString = GenericArr("apple");
const arrNumber = GenericArr(222);

console.log(arrString);
console.log(arrNumber);

//tuple

const ArrayWithTuple = (param1: string, param2: string) => [param1, param2];

//with tuple with generic

const GenericTuple = <X, Y>(param1: X, param2: Y) => [param1, param2];

const arrNum = GenericTuple("mim", true);
console.log(arrNum);

//with obj

const addStudent = <B>(studentInfo: B) => {
	return {
		...studentInfo,
	};
};

const std1 = {
	name: "mim",
	id: 2,
	roll: 23,
};

const std2 = {
	name: "rim",
	subj: "english",
	roll: 23,
};

console.log(addStudent(std2));


//with constraints
type stdd = { id: Number; name: string };

const addStudent1 = <D extends stdd>(studentInfo: D) => {
	return {
		...studentInfo,
	};
};

const std3 = {
	name: "mim",
	id: 2,
	roll: 23,
};

const std4 = {
	name: "rim",
	subj: "english",
	roll: 23,
};

console.log(addStudent(std2));
