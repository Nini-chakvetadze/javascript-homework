//ჩემი სავარაუდო პასუხები (Guesses);
// Boolean("")        - false ცარიელი ტექსტი falsy-ა
// Boolean("0")       - true  ტექსტი, რომელიც შეიცავს სიმბოლოს, truthy-ა
// Boolean(" ")       - true  გამოტოვებიანი ტექსტი truthyა
// Boolean(0)         - false რიცხვი 0 falsyა
// Boolean(-5)        - true  ნებისმიერი რიცხვი 0-ის გარდა truthy-ა
// Boolean(null)      - false (null falsy-ა)
// Boolean(undefined) - false 
// Boolean(true)      - true  
// Boolean(false)     - false 

// შედეგების შემოწმება Boolean() ფუნქციით
console.log('Boolean("") :', Boolean(""));
console.log('Boolean("0") :', Boolean("0"));
console.log('Boolean(" ") :', Boolean(" "));
console.log("Boolean(0) :", Boolean(0));
console.log("Boolean(-5) :", Boolean(-5));
console.log("Boolean(null) :", Boolean(null));
console.log("Boolean(undefined) :", Boolean(undefined));
console.log("Boolean(true) :", Boolean(true));
console.log("Boolean(false) :", Boolean(false));

// "0" არის ტექსტი რომელიც შეიცავს სიმბოლოს ამიტომ truthyა. ხოლო 0 არის რიცხვი რომელიც falseად ითვლება 