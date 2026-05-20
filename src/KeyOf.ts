//key of


type User = {
    id: number,
    name: string,
}

const user: User = {
    id: 2,
    name: "mim",
    
}

const Product = {
    brand:"hp",
}

//same thing
// const objGeneric = <X,Y extends keyof X>(obj: X,key:Y) => {
const objGeneric = <X>(obj: X, key: keyof X) => {
	return obj[key];
};

const rslt = objGeneric(user, "name");

const asq = objGeneric(Product, "brand");

console.log(asq)