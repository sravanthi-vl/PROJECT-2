// List of student objects
const students = [
    { name: "Ravi", age: 20, marks: 85 },
    { name: "Priya", age: 21, marks: 92 },
    { name: "Arun", age: 19, marks: 65 },
    { name: "Sneha", age: 22, marks: 78 },
    { name: "Kiran", age: 20, marks: 45 }
];

// 1. map()
const names = students.map(s => s.name);
console.log("Student Names:", names);

// 2. filter()
const passed = students.filter(s => s.marks >= 50);
console.log("Passed Students:", passed.map(s => s.name));

// 3. reduce()
const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log("Total Marks:", total);

// 4. sort()
const sorted = [...students].sort((a, b) => b.marks - a.marks);
console.log("Sorted Students:", sorted.map(s => s.name));

// 5. find()
const topper = students.find(s => s.marks > 90);
console.log("Student Above 90:", topper.name);

// 6. some()
const failed = students.some(s => s.marks < 50);
console.log("Any Student Failed:", failed);

// 7. every()
const adults = students.every(s => s.age >= 18);
console.log("All Students Adults:", adults);