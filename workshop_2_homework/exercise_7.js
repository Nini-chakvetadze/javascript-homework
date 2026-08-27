const ageInput = prompt("How old are you?\n");
const age = Number(ageInput);


const nextYearAge = age + 1;


console.log(`Next year you will be ${nextYearAge} years old.`);

// პრობლემა ის იყო რო promt() მომხმარებლის ასაკს  სტრინგად აბრუნებდა  ამიტომ რიცხვებს ვერ უმატებდა ერთმანეთის გვერდით აყენებდა