//ternary , nullish coalescing operator

const age: number = 20;
const isAdult: string = age >= 18 ? "Yes, I am an adult." : "No, I am not an adult.";
console.log(isAdult);


const userName: string | null = 'mim';
const displayName: string = userName ?? "Guest";
console.log(displayName);


