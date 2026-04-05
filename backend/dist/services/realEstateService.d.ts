import { RealEstateData } from '../types/index';
/**
 * Search real estate properties using public APIs
 * Using a free/public real estate data source
 */
export declare function searchProperties(location: string, maxPrice?: number): Promise<RealEstateData[]>;
/**
 * Get market analysis for a location
 */
export declare function getMarketAnalysis(location: string): Promise<string>;
/**
 * Get property recommendations
 */
export declare function getPropertyRecommendations(location: string, budget: number): Promise<RealEstateData[]>;
//# sourceMappingURL=realEstateService.d.ts.map