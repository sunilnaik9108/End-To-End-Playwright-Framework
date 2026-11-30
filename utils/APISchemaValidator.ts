
import Ajv from 'ajv';
import { APIResponse, expect } from '@playwright/test';

const ajv = new Ajv();

export class APISchemaValidator {

    static async validateSchema(
        response: APIResponse,
        schema: object
    ): Promise<void> {

        const responseBody = await response.json();

        const validate = ajv.compile(schema);

        const isValid = validate(responseBody);

        expect(
            isValid,
            `API Schema Validation Failed: ${JSON.stringify(validate.errors, null, 2)}`
        ).toBe(true);
    }
}
