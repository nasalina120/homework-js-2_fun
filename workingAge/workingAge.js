const isWorkingAgePerson = function (age) {
  if (age >= 16 && age <= 64) {
    return true;
  } else {
    return false;
  }
};

console.log(isWorkingAgePerson(20)); // true
console.log(isWorkingAgePerson(4)); // false
console.log(isWorkingAgePerson(88)); // false
