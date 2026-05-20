class Counter {
    // public count: number = 0;
    static count: number = 0; //static use krle amra class er sathe direct access korte parbo without creating instance
    
    // constructor use krle amra count er initial value set krte parbo but jodi na use kori tahole default value 0 hbe
	// constructor(count: number) {
	// 	this.count = count;
    // }
    // increment() { 
   static increment() { 
        // return (this.count = this.count + 1);
        return(Counter.count=Counter.count+1); //static use krle amra class er sathe direct access korte parbo without creating instance
    }
    // decrement() {
    static decrement() {
        // return (this.count = this.count - 1);
        return(Counter.count=Counter.count-1); //static use krle amra class er sathe direct access korte parbo without creating instance
    }
}

// const instance1=new Counter();
// console.log(instance1.increment());
// console.log(instance1.increment());
// console.log(instance1.decrement());

// const instance2 = new Counter();
// console.log(instance2.increment());
// console.log(instance2.increment());
// console.log(instance2.decrement());

console.log(Counter.increment())
console.log(Counter.increment())
console.log(Counter.decrement())