let number = -8.7;

console.log("1) number =", number);
console.log("Math.abs(number) =", Math.abs(number));
console.log("Math.round(number) =", Math.round(number));
console.log("Math.floor(number) =", Math.floor(number));
console.log("Math.ceil(number) =", Math.ceil(number));

let a = 2;
let b = 3;

let powResult = Math.pow(a, b);
let sqrtResult = Math.sqrt(powResult);

console.log("Math.pow(a, b) =", powResult);
console.log("Math.sqrt(Math.pow(a, b)) =", sqrtResult);


let randomInt = Math.floor(Math.random() * 20) + 1;
console.log("\n2) randomInt =", randomInt);

if (randomInt > 10) {
  console.log("დიდი რიცხვია");
} else {
  console.log("პატარა ან ტოლია 10-ის");
}

let str1 = "45";
let str2 = "18.75";
let str3 = "hello";

let intVal = parseInt(str1);
let floatVal = parseFloat(str2);

console.log("\n3) parseInt('45') =", intVal);
console.log("parseFloat('18.75') =", floatVal);

console.log("isNaN('hello') =", isNaN(str3));
console.log("isNaN(intVal) =", isNaN(intVal));
console.log("isNaN(floatVal) =", isNaN(floatVal));

console.log("isFinite(100) =", isFinite(100));
console.log("isFinite(Infinity) =", isFinite(Infinity));

let text = " JavaScript is interesting ";

console.log("\n4) text =", text);
console.log("length =", text.length);
console.log("toUpperCase() =", text.toUpperCase());
console.log("toLowerCase() =", text.toLowerCase());

let trimmed = text.trim();
console.log("trim() =", trimmed);


console.log("trimLeft() =", text.trimLeft ? text.trimLeft() : text.trimStart());
console.log("trimRight() =", text.trimRight ? text.trimRight() : text.trimEnd());

console.log('includes("JavaScript") =', text.includes("JavaScript"));
console.log('search("interesting") =', text.search("interesting"));


let sentence = "I love learning JavaScript";
console.log("\n5) sentence =", sentence);


let sliceLove = sentence.slice(2, 6);
console.log('slice("love") =', sliceLove);


let startJs = sentence.indexOf("JavaScript");
let jsWord = sentence.substring(startJs);
console.log('substring("JavaScript") =', jsWord);

let replaced = sentence.replace("love", "enjoy");
console.log("replace('love' -> 'enjoy') =", replaced);

let added = sentence.concat(" every day");
console.log('concat(" every day") =', added);


let name = " giorgi ";
name = name.trim();
name = name.toUpperCase();
console.log("\n6) name =", name);
console.log("name.length =", name.length);

let surname = "beridze";
let fullName = name.concat(" ", surname);
console.log("fullName (name + surname) =", fullName);


let price = "49.90";
let priceNumber = parseFloat(price);

let rounded = Math.round(priceNumber);
let discount = Math.floor(Math.random() * 30) + 1;

let finalPrice = rounded - discount;

console.log("\n7) price =", price);
console.log("parseFloat(price) =", priceNumber);
console.log("Math.round(price) =", rounded);
console.log("discount (1..30) =", discount);
console.log("finalPrice (rounded - discount) =", finalPrice);
