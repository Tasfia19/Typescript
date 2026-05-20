//enum vs as const

// enum Roles {
// 	Admin = "admin",
// 	User = "user",
// }

// const checkRole = (role: Roles) => {
// 	if (role === Roles.Admin) {
// 		return 5;
// 	} else {
// 		return 0;
// 	}
// };

// console.log(checkRole(Roles.User));


// 1.type of
    
// 2.key of
const Roles = {
	Admin: "admin",
	User: "user",
} as const;


const checkRole = ( role: (typeof Roles)[keyof typeof Roles]) => {
	if (role === Roles.Admin) {
		return 5;
	} else {
		return 0;
	}
};

console.log(checkRole(Roles.User));
