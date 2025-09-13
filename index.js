const containerElement = document.getElementById("container");
const cityElement = document.getElementById("city");
const weatherIconElement = document.getElementById("weather-icon");
const temperatureElement = document.getElementById("temperature");
const windSpeedElement = document.getElementById("wind-speed");
const weatherDescriptionElement = document.getElementById("weather-description");

async function loadWeather() {
    const resCoordinates = await fetch("https://get.geojs.io/v1/ip/geo.json");
    const objCoordinates = await resCoordinates.json();
    const { latitude, longitude, city } = objCoordinates;
    // console.log("latitude:", latitude, "longitude:", longitude, "city:", city);

    const resWeather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
    const objWeather = await resWeather.json();
    const {current_weather} = objWeather;
    console.log(current_weather);
    
    const { time, interval, temperature, windspeed, winddirection, is_day, weathercode
    } = current_weather;

    const resWeatherCode = await loadInterpretationWeatherCode(weathercode);
    const { code, description, icon } = resWeatherCode;

    cityElement.textContent = city.toUpperCase();
    weatherIconElement.src = icon;
    temperatureElement.textContent = `${temperature}°C`;
    windSpeedElement.textContent = `${windspeed} km/h`;
    weatherDescriptionElement.textContent = description.toLowerCase();
}

loadWeather();

async function loadInterpretationWeatherCode(weathercode) {
    const res = await fetch("interpretation-weather-code.json");
    const data = await res.json();
    
//     data.forEach(({description, icon}) =>  {
//         const desc = document.createElement("span");
//         desc.textContent = description;        
//         const img = document.createElement("img");
//         img.src = icon;
//         img.style.width = "200px";
//         containerElement.append(desc, img);
//     }
// );

    return data.find((item) => item.code === weathercode) || null;
}

