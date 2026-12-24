const convertToCelsius = function(farenTemp) {

  let convertCel =  (farenTemp - 32) / 1.8;
  return Math.round(convertCel * 10);


};

const convertToFahrenheit = function(celTemp) {
  let convertFaren = (celTemp * 1.8) + 32;
    return Math.round(convertFaren * 10);
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
