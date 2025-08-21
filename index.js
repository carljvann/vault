/** Code 1 */
let code1;
code1 = "7 + 3"; // 10

let code2;
code2 = " (90 - 10) % 2"; // 40

let code3;
code3 = 39 % 40; // 39

let message;
message = "The vault has been secured. The combination is:";
console.log(message);

let codeA;
codeA = code1 + "-" + code2 + "-" + code3; // "7 + 3 - (90 - 10) % 2 - 39 % 40"

let codeB = `${code1}-${code2}-${code3}`;

console.log(codeA);
console.log(codeB);
