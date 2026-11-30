
import { APIResponse, expect } from '@playwright/test';

export class APIResponseValidator {

    
    // Validate expected HTTP status code with a clear failure message
    static validateStatus(
        response: APIResponse,
        expectedStatus: number,
        customMessage?: string
    ): void {

        const actualStatus = response.status();

        expect(
            actualStatus,
            customMessage ??
            `Expected HTTP status ${expectedStatus}, but received ${actualStatus}`
        ).toBe(expectedStatus);
    }


    // Validate JSON Content-Type
    static validateContentType(response: APIResponse): void {
        const contentType = response.headers()['content-type'];

        expect(contentType).toContain('application/json');
    }

    // Validate required response fields
    static async validateRequiredFields(
        response: APIResponse,
        fields: string[]
    ): Promise<void> {
        const responseBody = await response.json();

        for (const field of fields) {
            expect(responseBody).toHaveProperty(field);
        }
    }

        // Validate an expected response header
    static validateHeader(
        response: APIResponse,
        headerName: string,
        expectedValue: string,
        customMessage?: string
    ): void {

        const headers = response.headers();
        const actualValue = headers[headerName.toLowerCase()];

        expect(
            actualValue,
            customMessage ??
            `Expected response header "${headerName}" to be "${expectedValue}", but received "${actualValue}"`
        ).toBe(expectedValue);
    }

        // Validate expected value of a response body field
    static async validateFieldValue(
        response: APIResponse,
        field: string,
        expectedValue: unknown,
        customMessage?: string
    ): Promise<void> {

        const responseBody = await response.json();

        expect(
            responseBody[field],
            customMessage ??
            `Expected field "${field}" to have value "${expectedValue}"`
        ).toBe(expectedValue);
    }

        // Validate multiple response body field values
    static async validateMultipleFieldValues(
        response: APIResponse,
        expectedFields: Record<string, unknown>,
        customMessage?: string
    ): Promise<void> {

        const responseBody = await response.json();

        for (const [field, expectedValue] of Object.entries(expectedFields)) {

            expect(
                responseBody[field],
                customMessage ??
                `Expected field "${field}" to have value "${expectedValue}"`
            ).toBe(expectedValue);
        }
    }

        // Validate response body field data type
    static async validateFieldType(
        response: APIResponse,
        field: string,
        expectedType: string,
        customMessage?: string
    ): Promise<void> {

        const responseBody = await response.json();

        const actualType = typeof responseBody[field];

        expect(
            actualType,
            customMessage ??
            `Expected field "${field}" to have type "${expectedType}", but received "${actualType}"`
        ).toBe(expectedType);
    }

        // Validate multiple response body field data types
    static async validateMultipleFieldTypes(
        response: APIResponse,
        expectedTypes: Record<string, string>,
        customMessage?: string
    ): Promise<void> {

        const responseBody = await response.json();

        for (const [field, expectedType] of Object.entries(expectedTypes)) {

            const actualType = typeof responseBody[field];

            expect(
                actualType,
                customMessage ??
                `Expected field "${field}" to have type "${expectedType}", but received "${actualType}"`
            ).toBe(expectedType);
        }
    }

        // Validate whether the API response body is an array
    static async validateArrayResponse(
        response: APIResponse,
        customMessage?: string
    ): Promise<void> {

        const responseBody = await response.json();

        expect(
            Array.isArray(responseBody),
            customMessage ??
            'Expected API response body to be an array'
        ).toBe(true);
    }

    // Validate the number of records in an API response array
static async validateArrayLength(
    response: APIResponse,
    expectedLength: number,
    customMessage?: string
): Promise<void> {

    const responseBody = await response.json();

    expect(
        Array.isArray(responseBody),
        'Expected API response body to be an array'
    ).toBe(true);

    expect(
        responseBody.length,
        customMessage ??
        `Expected array length to be ${expectedLength}, but received ${responseBody.length}`
    ).toBe(expectedLength);
    }

    // Validate whether the API response body is an empty array
static async validateEmptyArray(
    response: APIResponse,
    customMessage?: string
): Promise<void> {

    const responseBody = await response.json();

    expect(
        Array.isArray(responseBody),
        'Expected API response body to be an array'
    ).toBe(true);

    expect(
        responseBody.length,
        customMessage ?? 'Expected API response array to be empty'
    ).toBe(0);
    }

    // Validate whether the API response body contains at least one item
static async validateNonEmptyArray(
    response: APIResponse,
    customMessage?: string
): Promise<void> {

    const responseBody = await response.json();

    expect(
        Array.isArray(responseBody),
        'Expected API response body to be an array'
    ).toBe(true);

    expect(
        responseBody.length,
        customMessage ?? 'Expected API response array to contain at least one item'
    ).toBeGreaterThan(0);
    }
}
