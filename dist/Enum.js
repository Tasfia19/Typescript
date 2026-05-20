"use strict";
//enum vs as const
Object.defineProperty(exports, "__esModule", { value: true });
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
};
const checkRole = (role) => {
    if (role === Roles.Admin) {
        return 5;
    }
    else {
        return 0;
    }
};
console.log(checkRole(Roles.User));
//# sourceMappingURL=Enum.js.map