
import dotenv from 'dotenv';
import path from 'path';

// Load root .env file
dotenv.config();

// Get selected environment
const environment = process.env.APP_ENV || 'dev';

// Validate environment
const validEnvironments = ['dev', 'qa', 'prod'];

if (!validEnvironments.includes(environment)) {
    throw new Error(`Invalid environment: ${environment}`);
}

// Load environment-specific configuration
const envFilePath = path.resolve(
    process.cwd(),
    'test-data',
    'environments',
    `${environment}.env`
);

dotenv.config({
    path: envFilePath,
    override: true
});

// Get API Base URL
export const API_BASE_URL = process.env.API_BASE_URL;

if (!API_BASE_URL) {
    throw new Error(`API_BASE_URL is missing in ${environment}.env`);
}

// Get API authentication token
export const API_TOKEN = process.env.API_TOKEN;

// Centralized API configuration
export const API_CONFIG = {
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(API_TOKEN && {
            'Authorization': `Bearer ${API_TOKEN}`
        })
    }
};
