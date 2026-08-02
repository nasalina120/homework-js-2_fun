/**
 * Перевіряє, чи ділиться перше число на друге націло (без залишку)
 * @param {number} num1 - Перше число
 * @param {number} num2 - Друге число
 * @returns {boolean} True, якщо ділиться націло, інакше false
 */

const checkMultiplicity = function (num1, num2) {
  return num1 % num2 === 0;
};

console.log(checkMultiplicity(25, 5)); // true
console.log(checkMultiplicity(15, 3)); // true
console.log(checkMultiplicity(15, 5)); // true
console.log(checkMultiplicity(15, 4)); // false
