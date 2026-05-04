//dynamically generalized

type Corordinate<X, Y> = [X, Y];

const point1: Corordinate<number, number> = [10, 20];
const point2: Corordinate<string, string> = ["10", "20"];
const point3: Corordinate<number, string> = [10, "20"];

//array of objects

type GenericArray<T> = Array<T>;

// object type with generics
const userList: GenericArray<user> = [
    {
        name: "mim",
        age: 25,
    },
    {
        name: "rim",
        age: 25,
    }
]

//generics with type alias

type user = {
    name: string;
    age: number;
};