// profile.js - my profile card

const firstName = "Tamar";
const city = "Tbilisi";
const isStudent = true;

let age = 33;
let sessionsDone = 1;

// Update completed sessions
sessionsDone = sessionsDone + 1;

// My profile card
console.log(`
----- MY PROFILE -----
Name: ${firstName}
Age: ${age}
City: ${city}
Student: ${isStudent}
Sessions completed: ${sessionsDone}
----------------------
`);

// Check variable types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);