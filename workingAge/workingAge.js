const isWorkingAgePerson = function (age) {
  return age >= 16 && age <= 64;
};

console.log(isWorkingAgePerson(20)); // true
console.log(isWorkingAgePerson(4)); // false
console.log(isWorkingAgePerson(88)); // false
