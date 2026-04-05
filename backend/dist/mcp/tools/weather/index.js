"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.weatherTools = void 0;
const get_weather_1 = __importDefault(require("./get_weather"));
const get_weather_forecast_1 = __importDefault(require("./get_weather_forecast"));
exports.weatherTools = [
    get_weather_1.default,
    get_weather_forecast_1.default,
];
//# sourceMappingURL=index.js.map