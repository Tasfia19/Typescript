"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// getter and setter example
class BankAccount {
    name;
    id;
    _balance;
    constructor(name, id, balance) {
        this.name = name;
        this.id = id;
        this._balance = balance;
    }
    //without setter 
    addBalance(balance) {
        this._balance = this._balance + balance;
    }
    // setter use kre krte cai thle set keyword then function name then parameter then this._balance = this._balance + value; krte hbe return krbenah set krbe
    // set addBalance(value: number) {
    // 	this._balance = this._balance + value;
    // }
    balance() {
        return this._balance;
    }
}
const mimAccount = new BankAccount("mim1", 2, 500);
//with getter setter
// mimAccount.addBalance = 50;
// mimAccount.addBalance = 100;
// console.log(mimAccount.getBalance)
//getter setter use krle amra balance show krte parbo but direct access krte parbo na karon balance
// private tai direct access krle error dibe but getter setter use krle amra balance show krte parbo
// and update krte parbo without direct access & also function ar moto call krte hoinah
// without getter setter
mimAccount.addBalance(100);
mimAccount.addBalance(500);
console.log(mimAccount.balance());
//# sourceMappingURL=GetterSetter.js.map