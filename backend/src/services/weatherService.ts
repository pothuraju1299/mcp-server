import axios from 'axios';

interface WeatherData {
  temp: number;
  humidity: number;
  description: string;
  windSpeed: number;
  feelsLike: number;
  pressure: number;
}

const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Fetch current weather data for a location
 */
export async function getWeatherByCity(
  city: string,
  apiKey: string
): Promise<WeatherData | null> {
  try {
    const url = `${OPENWEATHER_BASE_URL}/weather?q=${city}&appid=${apiKey}&units=metric`;
    console.log(`  🔗 API URL: ${OPENWEATHER_BASE_URL}/weather?q=${city}&appid=***&units=metric`);

    const response = await axios.get(url);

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
  } catch (error) {
    console.error(`  ❌ Error fetching weather for ${city}:`, error instanceof Error ? error.message : error);
    return null;
  }
}

/**
 * Get weather forecast analysis
 */
export async function getWeatherForecast(
  city: string,
  apiKey: string
): Promise<any | null> {
  try {
    const url = `${OPENWEATHER_BASE_URL}/forecast?q=${city}&appid=${apiKey}&units=metric`;
    console.log(`  🔗 API URL: ${OPENWEATHER_BASE_URL}/forecast?q=${city}&appid=***&units=metric`);

    const response = await axios.get(url);

    console.log(`  📊 Raw API Response Status: ${response.status}`);
    console.log(`  📊 Raw API Data (first forecast item):`, response.data.list?.[0]);

    return response.data;
  } catch (error) {
    console.error(`  ❌ Error fetching forecast for ${city}:`, error instanceof Error ? error.message : error);
    return null;
  }
}

/**
 * Analyze weather trends
 */
export async function analyzeWeatherTrends(
  city: string,
  apiKey: string
): Promise<string> {
  console.log(`  📍 Analyzing trends for: ${city}`);
  const forecast = await getWeatherForecast(city, apiKey);
  if (!forecast) return 'Unable to analyze weather trends.';

  const temps = forecast.list.slice(0, 8).map((item: any) => item.main.temp);
  const avgTemp = temps.reduce((a: number, b: number) => a + b) / temps.length;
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
