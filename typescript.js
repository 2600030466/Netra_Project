"use strict";
/*let studentName:string = "Puneeth";
let age:number = 17;
let isStudent: boolean = true;
let subjects: string[] = ["HTML", "CSE", "JavaScript"];
let details: any = "Computer Science";

console.log("Name: ", studentName);
console.log("Age: ", age);
console.log("Student: ", isStudent);
console.log(subjects);
console.log("Detials: ", details);*/
/*let Name = "Puneeth";
let marks = "90";
let result = true;

console.log(Name);
console.log(marks);
console.log(result);*/
/*let studentId:number | string;
studentId = 101;
console.log(studentId);

studentId="CSE101";
console.log(studentId);*/
/*type StudentID = number | string;
let id1: StudentID=101;
let id2: StudentID="CSE102";

console.log(id1);
console.log(id2);*/
/*type Student={
    name:string;
    age:number;
    department:string;
};
let s1:Student={
    name:"Puneeth",
    age:17,
    department:"CSE"
};
console.log(s1);*/
/*function add(a:number,b:number):number{
    return a+b;
}
let result: number = add(10,20);
console.log("Addition:",result);*/
//Arrow function
/*const multiply = (a:number,b:number):number => {
    return a*b;
};
console.log(multiply(5,4));*/
//Optional Properties
/*interface Employee{
    id:number;
    name:string;
    salary?:number;
}
let emp1:Employee={
    id:101,
    name:"Puneeth",
    salary:10000000
};
let emp2:Employee={
    id:102,
    name:"Khasim",
    salary:1000000
};
console.log(emp1);
console.log(emp2);*/
//Enums(they allow us to define a collection of named constants)
var Days;
(function (Days) {
    Days[Days["Monday"] = 0] = "Monday";
    Days[Days["Tuesday"] = 1] = "Tuesday";
    Days[Days["Wednesday"] = 2] = "Wednesday";
    Days[Days["Thursday"] = 3] = "Thursday";
    Days[Days["Friday"] = 4] = "Friday";
    Days[Days["Saturday"] = 5] = "Saturday";
    Days[Days["Sunday"] = 6] = "Sunday";
})(Days || (Days = {}));
let today = Days.Monday;
console.log(today);
