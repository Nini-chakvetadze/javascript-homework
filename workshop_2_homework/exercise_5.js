
const age = 20;
const hasTicket = true;
const isStudent = false;


const isAdultWithTicket = age >= 18 && hasTicket;
console.log("Adult with ticket:", isAdultWithTicket);

const isStudentOrHasTicket = isStudent || hasTicket;
console.log("Student or has ticket:", isStudentOrHasTicket);


const isNotStudent = !isStudent;
console.log("Not a student:", isNotStudent);


const isUnder18OrStudent = age < 18 || isStudent;
console.log("Under 18 or student:", isUnder18OrStudent);

const isAdultAndNotStudent = age >= 18 && !isStudent;
console.log("Adult and not a student:", isAdultAndNotStudent);