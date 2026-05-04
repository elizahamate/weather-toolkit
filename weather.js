// 1. Import the fetch tool
import fetch from 'node-fetch';

async function getLocalWeather() {
    // 2. The URL for a free, no-key-required Weather API (Open-Meteo)
    // Coordinates for Nairobi: -1.28, 36.82
    const url = "https://api.open-meteo.com/v1/forecast?latitude=-1.28&longitude=36.82&current_weather=true";

    try {
        console.log("Fetching weather data...");
        const response = await fetch(url);
        
        // 3. Convert the response to JSON
        const data = await response.json();

        // 4. Extract specific info
        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        console.log("----------------------------");
        console.log(`Current Temp: ${temp}°C`);
        console.log(`Wind Speed: ${wind} km/h`);
        console.log("----------------------------");
        
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

getLocalWeather();