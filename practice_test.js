// Student Information
let name = "Oreoluwa";
let department = "Software Engineering";

console.log(name);
console.log(department);

// Add two numbers
function addNumbers(a, b) {
    return a + b;
}

console.log(addNumbers(5, 3));

// Check even or odd
function checkNumber(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(checkNumber(7));

// Array of students
let students = ["Ada", "John", "Mary", "Peter", "David"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}