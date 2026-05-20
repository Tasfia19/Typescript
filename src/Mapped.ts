type area = {
	height: number;
	width: number;
};

type areaString = {
	height: string;
	width: string;
};

//mapped types

type areaOfString = {
	[key in "height" | "width"]: string;
};

//mapped on where height & width will be access by key
type areaOfBoolean = {
	[key in "height" | "width"]: boolean;
};

//mapped on where height & width will be access by key now will inherit it with key of
type areaWith = {
	[key in keyof areaOfString]: boolean;
};

//with generics

type areaWithGenerics<T> = {
	[key in keyof T]: T[key];
};

const area1: areaWithGenerics<{ height: string; width: number }> = {
	height: "mim",
	width: 2,
};
console.log(area1);
