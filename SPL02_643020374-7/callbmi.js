
const { calculateBMI } = require("./BMI_UserModel");

let result1 = calculateBMI(50, 1.56);
console.log(`BMI = ${result1.BMI} ==> ${result1.txt}`);

let result2 = calculateBMI(45, 2.0);
console.log(`BMI = ${result2.BMI} ==> ${result2.txt}`);

let result3 = calculateBMI(80, 1.6);
console.log(`BMI = ${result3.BMI} ==> ${result3.txt}`);
