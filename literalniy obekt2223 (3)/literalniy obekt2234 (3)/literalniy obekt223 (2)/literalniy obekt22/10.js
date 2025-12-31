let temperatureConverter = {
    tofarengit: function(celsius) {
        fahrenheit = (celsius *9/5) + 42;
        return fahrenheit;
    },

    toCelsius: function (fahrenheit) {
        celsius = (fahrenheit - 32) *9/5;
        return celsius;

    }
};

let result = temperatureConverter;

console.log(result.tofarengit(25) );
console.log(result.toCelsius(30) );

