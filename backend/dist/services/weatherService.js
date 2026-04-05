"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWeatherByCity = getWeatherByCity;
exports.getWeatherForecast = getWeatherForecast;
exports.analyzeWeatherTrends = analyzeWeatherTrends;
const axios_1 = __importDefault(require("axios"));
const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
/**
 * Fetch current weather data for a location
 */
async function getWeatherByCity(city, apiKey) {
    try {
        const url = `${OPENWEATHER_BASE_URL}/weather?q=${city}&appid=${apiKey}&units=metric`;
        console.log(`  🔗 API URL: ${OPENWEATHER_BASE_URL}/weather?q=${city}&appid=***&units=metric`);
        const response = await axios_1.default.get(url);
        console.log(`  📊 Raw API Response Status: ${response.status}`);
        console.log(`  📊 Raw API Data:`, {
            temp: response.data.main.temp,
            humidity: response.data.main.humidity,
            description: response.data.weather[0].description,
            windSpeed: response.data.wind.speed,
            feelsLike: response.data.main.feels_like,
            pressure: response.data.main.pressure,
        });
        const data = response.data;
        return {
            temp: data.main.temp,
            humidity: data.main.humidity,
            description: data.weather[0].description,
            windSpeed: data.wind.speed,
            feelsLike: data.main.feels_like,
            pressure: data.main.pressure,
        };
    }
    catch (error) {
        console.error(`  ❌ Error fetching weather for ${city}:`, error instanceof Error ? error.message : error);
        return null;
    }
}
/**
 * Get weather forecast analysis
 */
async function getWeatherForecast(city, apiKey) {
    try {
        const url = `${OPENWEATHER_BASE_URL}/forecast?q=${city}&appid=${apiKey}&units=metric`;
        console.log(`  🔗 API URL: ${OPENWEATHER_BASE_URL}/forecast?q=${city}&appid=***&units=metric`);
        const response = await axios_1.default.get(url);
        console.log(`  📊 Raw API Response Status: ${response.status}`);
        console.log(`  📊 Raw API Data (first forecast item):`, response.data.list?.[0]);
        return response.data;
    }
    catch (error) {
        console.error(`  ❌ Error fetching forecast for ${city}:`, error instanceof Error ? error.message : error);
        return null;
    }
}
/**
 * Analyze weather trends
 */
async function analyzeWeatherTrends(city, apiKey) {
    console.log(`  📍 Analyzing trends for: ${city}`);
    const forecast = await getWeatherForecast(city, apiKey);
    if (!forecast)
        return 'Unable to analyze weather trends.';
    const temps = forecast.list.slice(0, 8).map((item) => item.main.temp);
    const avgTemp = temps.reduce((a, b) => a + b) / temps.length;
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
    console.log(`  📊 Trend Analysis: Avg=${avgTemp.toFixed(1)}°C, Min=${minTemp.toFixed(1)}°C, Max=${maxTemp.toFixed(1)}°C`);
    return `
Weather Analysis for ${city}:
- Average Temperature: ${avgTemp.toFixed(1)}°C
- Temperature Range: ${minTemp.toFixed(1)}°C to ${maxTemp.toFixed(1)}°C
- Trend: ${avgTemp > 20 ? 'Warm' : 'Cool'} weather expected
  `;
}
//# sourceMappingURL=weatherService.js.map