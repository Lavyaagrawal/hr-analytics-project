const fs = require("fs");

const data = fs.readFileSync("employees.json", "utf-8");
const employees = JSON.parse(data);

console.log(employees);

employees.sort((a, b) => {
  return b.salary - a.salary;
});
console.log("Sorted Employees:", employees);

const experiencedEmployees = employees.filter((emp) => emp.experience >= 3);
const summary = experiencedEmployees.map((emp) => {
  return {
    name: emp.name,
    department: emp.department,
    bonus: emp.salary * 0.1 * emp.experience,
  };
});
console.log(summary);

const totalSalary = experiencedEmployees.reduce((sum, emp) => {
  return sum + emp.salary;
}, 0);
console.log("total Salary: ", totalSalary);

console.log("1. Sorted Employees:", employees);
console.log("2. Summary with Bonus:", summary);
console.log("3. Total Salary Expenditure:", totalSalary);