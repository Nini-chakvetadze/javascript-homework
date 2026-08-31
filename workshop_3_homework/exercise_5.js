const rawWord = prompt("Type a word:");
const word = rawWord.trim().toLowerCase();

let vowelCount = 0;

for (let i = 0; i < word.length; i++) {
  const char = word[i];
  if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    vowelCount += 1;
  }
}

console.log(`"${word}" has ${vowelCount} vowels out of ${word.length} letters.`);
