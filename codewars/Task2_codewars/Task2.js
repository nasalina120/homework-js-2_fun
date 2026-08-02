var calculate = function calculate(a, o, b) {
  if (o !== "-" && o !== "*" && o !== "/" && o !== "+") {
    return null;
  }

  if (o === "/" && b === 0) {
    return null;
  }

  if (o === "+") {
    return a + b;
  } else if (o === "-") {
    return a - b;
  } else if (o === "*") {
    return a * b;
  } else if (o === "/") {
    return a / b;
  }
};

const result = calculate(4, "*", 5);
console.log("result :>> ", result);
