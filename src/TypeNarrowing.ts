//type guard
//typeof & in

type alphanum = number | string;

const add = (num1: alphanum, num2: alphanum) => {
	if (typeof num1 === "number" && typeof num2 === "number") {
		return num1 + num2;
	} else {
		return num1.toString() + num2.toString();
	}
};

console.log(add(5, 6));

//in

type normalUser = {
    name: string;
}

type admin = {
    name: string;
    role: "Admin";
}


const guestUser = (user: normalUser | admin) => {
    if ("role" in user) {
        console.log(`${user.name} & with ${user.role}`)
    }
    else {
        console.log(user.name);
    }
};

// guestUser({ name: "Normal", role:"Admin" });
guestUser({ name: "Normal" });




//instance of

class Person  {
    name: string;

    constructor(name: string){
        this.name = name;
    }
    getHours(num: Number) {
        console.log(`${num}`);
        
    }
}

class Student extends Person {
	roll: number;
	constructor(name: string, roll: number) {
		super(name);
		this.roll = roll;
	}
	doStudy(hours:number) {
		console.log(`he study ${hours} & ${this.roll}`);
	}
}

class Teacher extends Person {
	constructor(name: string) {
		super(name);
	}
	doTech(hours: number) {
		console.log(`he take class ${hours}`);
	}
}

//function true false

const isStudent = (user: Person) => {
    return user instanceof Student;
}
const isTeacher = (user: Person) => {
    return user instanceof Teacher
}


//  with the function 

const Guest = (user: Person) => {
	if (isTeacher(user)) {
		user.doTech(6);
	} else if (isStudent(user)) {
		user.doStudy(5);
	} else {
		user.getHours(5);
	}
};

// manually 

// const Guest = (user: Person)=>{
//     if (user instanceof Teacher) {
//         user.doTech(6)
//     }
//     else if (user instanceof Student) {
//         user.doStudy(5);
//     }
//     else {
//         user.getHours(5);
//     }
    
// }

const std1 = new Student("mim",87);
const tch = new Teacher("rii")

Guest(std1);
