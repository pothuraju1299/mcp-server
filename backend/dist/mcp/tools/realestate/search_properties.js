"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Search Properties Tool
 * Searches for real estate properties by location
 */
class SearchPropertiesTool {
    constructor() {
        this.name = 'search_properties';
        this.description = 'Search for real estate properties by location and price';
        this.inputSchema = {
            type: 'object',
            properties: {
                location: {
                    type: 'string',
                    description: 'Location/city name',
                },
                maxPrice: {
                    type: 'number',
                    description: 'Maximum price filter (optional)',
                },
            },
            required: ['location'],
        };
    }
    async execute(args) {
        try {
            const { location, maxPrice } = args;
            if (!location || typeof location !== 'string') {
                return {
                    success: false,
                    error: 'Invalid location parameter',
                };
            }
            // Mock properties data
            const properties = [
                {
                    id: '1',
                    address: `123 Main St, ${location}`,
                    price: 350000,
                    beds: 3,
                    baths: 2,
                    sqft: 2000,
                    type: 'Single Family',
                },
                {
                    id: '2',
                    address: `456 Oak Ave, ${location}`,
                    price: 200000,
                    beds: 2,
                    baths: 1,
                    sqft: 1200,
                    type: 'Condo',
                },
                {
                    id: '3',
                    address: `789 Pine Rd, ${location}`,
                    price: 500000,
                    beds: 4,
                    baths: 3,
                    sqft: 3000,
                    type: 'Single Family',
                },
            ];
            const filtered = maxPrice
                ? properties.filter((p) => p.price <= maxPrice)
                : properties;
            return {
                success: true,
                data: {
                    location,
                    count: filtered.length,
                    properties: filtered,
                },
            };
        }
        catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    }
}
exports.default = new SearchPropertiesTool();
//# sourceMappingURL=search_properties.js.map