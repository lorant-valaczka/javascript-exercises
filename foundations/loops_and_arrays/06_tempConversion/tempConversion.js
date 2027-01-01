const convertToCelsius = function(fahrenheit) {
  const celsius = (fahrenheit - 32) * 5/9;
  const rounded = Math.round(celsius * 10) / 10;
  return rounded
};

const convertToFahrenheit = function(celsius) {
  const fahrenheit = celsius * 9/5 + 32;
  const rounded = Math.round(fahrenheit * 10) / 10;
  return rounded

};

console.log(convertToCelsius(12)) // fahrenheit to celsius, should return 0

console.log(convertToFahrenheit(20)) // celsius to fahrenheit, should return 32


// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
