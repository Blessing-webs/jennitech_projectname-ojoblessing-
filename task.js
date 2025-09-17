function calculator(b, l, operator) {
  switch (operator) {
    // Arithmetic
    case "+":
      return b + l;
    case "-":
      return b - l;
    case "*":
      return b * l;
    case "/":
      return b / l;
    case "%":
      return b % l;

      //  Comparison
    case "==":
      return b == l;   
    case "===":
      return b === l;  
       case ">":
      return b > l;
    case "<":
      return b < l;
    case "!=":
      return b != l;

    // Logical 
    case "&&":
      return b && l;
    case "||":
      return b || l;
    case "!":
      return !b; 

      default:
      return "Invalid operator";
  }
}

// // the calculator

console.log("Arithmetic:");
console.log("4 + 4 =", calculator(4, 4, "+"));
console.log("4 - 4 =", calculator(4, 4, "-"));
console.log("4 * 4 =", calculator(4, 4, "*"));
console.log("4 / 4 =", calculator(4, 4, "/"));
console.log("4 % 4 =", calculator(4, 4, "%"));

console.log("\nComparison:");
console.log("4 == 4 =", calculator(4, "4", "=="));
console.log("4 === 4 =", calculator(4, "4", "==="));
console.log("16 > 8 =", calculator(16, 8, ">"));
console.log("16 < 8 =", calculator(16, 8, "<"));
console.log("16 != 8 =", calculator(16, 8, "!="));

console.log("\nLogical:");
console.log("true && false =", calculator(true, false, "&&"));
console.log("true || false =", calculator(true, false, "||"));
console.log("!true =", calculator(true, null, "!"));