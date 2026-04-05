import { WeatherData } from '../types/index';
/**
 * Fetch current weather data for a location
 */
export declare function getWeatherByCity(city: string, apiKey: string): Promise<WeatherData | null>;
/**
 * Get weather forecast analysis
 */
export declare function getWeatherForecast(city: string, apiKey: string): Promise<any | null>;
/**
 * Analyze weather trends
 */
export declare function analyzeWeatherTrends(city: string, apiKey: string): Promise<string>;
//# sourceMappingURL=weatherService.d.ts.map