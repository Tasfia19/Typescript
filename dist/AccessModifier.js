"use strict";
//AccessModifier
Object.defineProperty(exports, "__esModule", { value: true });
// public private protected
class BankAcoount {
    name;
    id;
    // private balance: number;
    balance;
    constructor(name, id, balance) {
        this.name = name;
        this.id = id;
        this.balance = balance;
    }
    //arrow function use korle  BankAcoount {
    //   name: 'mim',
    //   id: 2,
    //   balance: 700,
    //   addBalance: [Function: addBalance] //eta asbe karon That makes it an own property of the object instance
    // }
    //     addBalance=(balance: number)=>{
    //         this.balance =this.balance+ balance;
    // }
    //show na korar jonne normal function use korbo
    addBalance(balance) {
        this.balance = this.balance + balance;
    }
}
//child class
class studentBank extends BankAcoount {
    test(bal) {
        this.balance = this.balance - bal;
    }
}
const mim = new BankAcoount("mim", 2, 200);
mim.addBalance(500);
console.log(mim);
const student = new studentBank("rim", 6, 200);
student.test(5);
console.log(student);
//# sourceMappingURL=AccessModifier.js.map