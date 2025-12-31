// 10. Реализуйте объект weatherForecast с методами setForecast (устанавливает прогноз погоды) и getForecast (возвращает прогноз для указанного дня).  

let weatherForecast = {
    prognoz: [
        {
            date: '12.12.2024',
            sunny: true,
            windSpeed: 12,
            temperature: 30
        },
        {
            date: '13.12.2024',
            sunny: true,
            windSpeed: 15,
            temperature: 25
        },
        {
            date: '14.12.2024',
            sunny: true,
            windSpeed: 18,
            temperature: 28
        },
        {
            date: '15.12.2024',
            sunny: true,
            windSpeed: 16,
            temperature: 26
        },
    ],
    setForecast: function (date, sunny, windSpeed, temperature ) {
        this.prognoz.push({
            date: date,
            sunny: sunny,
            windSpeed: windSpeed,
            temperature: temperature
        })  
    },

    getForecast (date) {
        this.prognoz.filter(num => num.date == date);
        
        return date;
    }
};

weatherForecast.setForecast('12.12.2024', true, 6, 35);
// console.log(weatherForecast);
console.log(weatherForecast.getForecast('14.12.2024', true, 18, 28))