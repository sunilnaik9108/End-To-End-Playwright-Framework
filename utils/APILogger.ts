
import { APIResponse } from '@playwright/test';

export class APILogger {

    // Logging configuration
    static readonly config = {
        logRequestBody: true,
        logResponseBody: true
    };

    // Sensitive headers that should never appear in logs
    private static readonly sensitiveHeaderPattern =
        /authorization|cookie|api[-_]?key|token|secret|password/i;

    // Sensitive fields inside request and response bodies
    private static readonly sensitiveBodyPattern =
        /password|passwd|token|secret|api[-_]?key|authorization|cookie|access[-_]?token|refresh[-_]?token|client[-_]?secret/i;

    // Generate timestamp
    private static getTimestamp(): string {
        return new Date().toISOString();
    }

    // Mask sensitive header values
    private static maskHeaders(
        headers: Record<string, string>
    ): Record<string, string> {

        const maskedHeaders: Record<string, string> = {};

        for (const [key, value] of Object.entries(headers)) {

            maskedHeaders[key] =
                this.sensitiveHeaderPattern.test(key)
                    ? '********'
                    : value;
        }

        return maskedHeaders;
    }

    // Recursively mask sensitive body fields
    private static maskSensitiveData(data: unknown): unknown {

        if (Array.isArray(data)) {
            return data.map(item => this.maskSensitiveData(item));
        }

        if (data !== null && typeof data === 'object') {

            const maskedData: Record<string, unknown> = {};

            for (const [key, value] of Object.entries(data)) {

                maskedData[key] =
                    this.sensitiveBodyPattern.test(key)
                        ? '********'
                        : this.maskSensitiveData(value);
            }

            return maskedData;
        }

        return data;
    }

    // Log API request
    static logRequest(
        method: string,
        url: string,
        headers?: Record<string, string>,
        data?: object
    ): void {

        console.log('\n========== API REQUEST ==========');
        console.log(`Timestamp: ${this.getTimestamp()}`);
        console.log(`Method: ${method}`);
        console.log(`URL: ${url}`);

        if (headers) {
            console.log('Headers:', this.maskHeaders(headers));
        }

        if (this.config.logRequestBody && data !== undefined) {

            console.log(
                'Request Body:',
                JSON.stringify(this.maskSensitiveData(data), null, 2)
            );

        } else if (!this.config.logRequestBody) {

            console.log('Request Body: [Logging Disabled]');
        }

        console.log('=================================\n');
    }

    // Log API response
    static async logResponse(
        response: APIResponse,
        responseTime: number
    ): Promise<void> {

        console.log('\n========== API RESPONSE ==========');
        console.log(`Timestamp: ${this.getTimestamp()}`);
        console.log(`Status: ${response.status()}`);
        console.log(`Status Text: ${response.statusText()}`);
        console.log(`Response Time: ${responseTime} ms`);

        if (this.config.logResponseBody) {

            try {
                const responseBody: unknown = await response.json();

                console.log(
                    'Response Body:',
                    JSON.stringify(
                        this.maskSensitiveData(responseBody),
                        null,
                        2
                    )
                );

            } catch {
                console.log('Response Body: Unable to parse JSON');
            }

        } else {

            console.log('Response Body: [Logging Disabled]');
        }

        console.log('==================================\n');
    }

    // Log API request failures
    static logError(
        method: string,
        url: string,
        error: unknown
    ): void {

        console.error('\n========== API ERROR ==========');
        console.error(`Timestamp: ${this.getTimestamp()}`);
        console.error(`Method: ${method}`);
        console.error(`URL: ${url}`);

        if (error instanceof Error) {
            console.error(`Error: ${error.message}`);
        } else {
            console.error('Error: Unknown API failure');
        }

        console.error('================================\n');
    }
}
