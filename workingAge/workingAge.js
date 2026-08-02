/**
 * Чи є людина працездатного віку (від 16 до 64 років включно).
 * @param {number} age - вік
 * @returns {boolean} - true, якщо вік працездатний, інакше false.
 */

const isWorkingAgePerson = function (age) {
  return age >= 16 && age <= 64;
};

console.log(isWorkingAgePerson(20)); // true
console.log(isWorkingAgePerson(4)); // false
console.log(isWorkingAgePerson(88)); // false
