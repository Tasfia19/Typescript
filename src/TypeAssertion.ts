//type assertion

const a: string = "Hello, TypeScript!";


console.log(a.length); // Output: 18




const someValue: unknown = "This is a string";

// Type assertion using 'as' syntax
const strLength: number = (someValue as string).length;
console.log(strLength); // Output: 18


// Type assertion using angle-bracket syntax
const strLength2: number = (<string>someValue).length;
console.log(strLength2); // Output: 18


const result = myFunction(someValue as string);
console.log(result); // Output: 18

function myFunction(value: string) {
    console.log("The length of the string is: " + value.length);
    return value.length;
}