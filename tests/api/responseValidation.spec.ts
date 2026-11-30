
import { test, expect } from '../../fixtures/apiFixtures';
import { APIResponseValidator } from '../../utils/APIResponseValidator';

test('VALIDATION_001 - Verify successful status code validation', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    APIResponseValidator.validateStatus(response, 200);
});

test('VALIDATION_002 - Verify status code validation with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    APIResponseValidator.validateStatus(
        response,
        200,
        'GET request should return HTTP 200'
    );
});

test('VALIDATION_003 - Verify status validation detects incorrect status', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(() => {
        APIResponseValidator.validateStatus(response, 201);
    }).toThrow(
        'Expected HTTP status 201, but received 200'
    );
});

// VALIDATION_004 - Verify Content-Type response header
test('VALIDATION_004 - Verify Content-Type response header', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    APIResponseValidator.validateHeader(
        response,
        'content-type',
        'application/json; charset=utf-8'
    );
});


// VALIDATION_005 - Verify response header with custom message
test('VALIDATION_005 - Verify response header with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    APIResponseValidator.validateHeader(
        response,
        'content-type',
        'application/json; charset=utf-8',
        'API should return JSON response'
    );
});


// VALIDATION_006 - Verify incorrect response header validation
test('VALIDATION_006 - Verify incorrect response header validation', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(() => {
        APIResponseValidator.validateHeader(
            response,
            'content-type',
            'application/xml'
        );
    }).toThrow(
        'Expected response header "content-type" to be "application/xml"'
    );
});

// VALIDATION_007 - Verify expected response body field value
test('VALIDATION_007 - Verify expected response body field value', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateFieldValue(
        response,
        'userId',
        1
    );
});


// VALIDATION_008 - Verify response body field with custom message
test('VALIDATION_008 - Verify response body field with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateFieldValue(
        response,
        'title',
        'sunt aut facere repellat provident occaecati excepturi optio reprehenderit',
        'Post title should match the expected value'
    );
});


// VALIDATION_009 - Verify incorrect response body field value
test('VALIDATION_009 - Verify incorrect response body field value', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await expect(
        APIResponseValidator.validateFieldValue(
            response,
            'userId',
            999
        )
    ).rejects.toThrow(
        'Expected field "userId" to have value "999"'
    );
});

// VALIDATION_010 - Verify multiple response body field values
test('VALIDATION_010 - Verify multiple response body field values', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateMultipleFieldValues(
        response,
        {
            userId: 1,
            id: 1
        }
    );
});


// VALIDATION_011 - Verify multiple fields with custom message
test('VALIDATION_011 - Verify multiple fields with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateMultipleFieldValues(
        response,
        {
            userId: 1,
            id: 1
        },
        'Post response fields should match expected values'
    );
});


// VALIDATION_012 - Verify incorrect multiple field values
test('VALIDATION_012 - Verify incorrect multiple field values', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await expect(
        APIResponseValidator.validateMultipleFieldValues(
            response,
            {
                userId: 999,
                id: 1
            }
        )
    ).rejects.toThrow(
        'Expected field "userId" to have value "999"'
    );
});

// VALIDATION_013 - Verify response body data types
test('VALIDATION_013 - Verify response body data types', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateFieldType(
        response,
        'userId',
        'number'
    );

    await APIResponseValidator.validateFieldType(
        response,
        'title',
        'string'
    );
});


// VALIDATION_014 - Verify data type with custom message
test('VALIDATION_014 - Verify data type with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateFieldType(
        response,
        'userId',
        'number',
        'Post userId should be a number'
    );
});


// VALIDATION_015 - Verify incorrect response body data type
test('VALIDATION_015 - Verify incorrect response body data type', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await expect(
        APIResponseValidator.validateFieldType(
            response,
            'userId',
            'string'
        )
    ).rejects.toThrow(
        'Expected field "userId" to have type "string", but received "number"'
    );
});

// VALIDATION_016 - Verify multiple response body field data types
test('VALIDATION_016 - Verify multiple response body field data types', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateMultipleFieldTypes(
        response,
        {
            userId: 'number',
            id: 'number',
            title: 'string',
            body: 'string'
        }
    );
});


// VALIDATION_017 - Verify multiple field types with custom message
test('VALIDATION_017 - Verify multiple field types with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await APIResponseValidator.validateMultipleFieldTypes(
        response,
        {
            userId: 'number',
            title: 'string'
        },
        'Post response data types should match the API contract'
    );
});


// VALIDATION_018 - Verify incorrect multiple field data type
test('VALIDATION_018 - Verify incorrect multiple field data type', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await expect(
        APIResponseValidator.validateMultipleFieldTypes(
            response,
            {
                userId: 'string',
                id: 'number'
            }
        )
    ).rejects.toThrow(
        'Expected field "userId" to have type "string", but received "number"'
    );
});

// VALIDATION_019 - Verify API response body is an array
test('VALIDATION_019 - Verify API response body is an array', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await APIResponseValidator.validateArrayResponse(response);
});


// VALIDATION_020 - Verify array response with custom message
test('VALIDATION_020 - Verify array response with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await APIResponseValidator.validateArrayResponse(
        response,
        'Posts API should return an array'
    );
});


// VALIDATION_021 - Verify array validation detects an object response
test('VALIDATION_021 - Verify array validation detects an object response', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    await expect(
        APIResponseValidator.validateArrayResponse(response)
    ).rejects.toThrow(
        'Expected API response body to be an array'
    );
});

// VALIDATION_022 - Verify expected API response array length
test('VALIDATION_022 - Verify expected array length', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await APIResponseValidator.validateArrayLength(response, 100);
});


// VALIDATION_023 - Verify array length with custom message
test('VALIDATION_023 - Verify array length with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await APIResponseValidator.validateArrayLength(
        response,
        100,
        'Posts API should return exactly 100 records'
    );
});


// VALIDATION_024 - Verify array length detects incorrect count
test('VALIDATION_024 - Verify incorrect array length', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await expect(
        APIResponseValidator.validateArrayLength(response, 99)
    ).rejects.toThrow(
        'Expected array length to be 99, but received 100'
    );
});

// VALIDATION_025 - Verify API returns an empty array
test('VALIDATION_025 - Verify empty API response array', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts?userId=999'
    );

    await APIResponseValidator.validateEmptyArray(response);
});


// VALIDATION_026 - Verify empty array with custom message
test('VALIDATION_026 - Verify empty array with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts?userId=999'
    );

    await APIResponseValidator.validateEmptyArray(
        response,
        'Expected no posts for the specified user'
    );
});


// VALIDATION_027 - Verify empty array validation detects records
test('VALIDATION_027 - Verify non-empty array detection', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await expect(
        APIResponseValidator.validateEmptyArray(response)
    ).rejects.toThrow(
        'Expected API response array to be empty'
    );
});

// VALIDATION_028 - Verify API returns a non-empty array
test('VALIDATION_028 - Verify non-empty API response array', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await APIResponseValidator.validateNonEmptyArray(response);
});


// VALIDATION_029 - Verify non-empty array with custom message
test('VALIDATION_029 - Verify non-empty array with custom message', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts'
    );

    await APIResponseValidator.validateNonEmptyArray(
        response,
        'Posts API should return at least one record'
    );
});


// VALIDATION_030 - Verify non-empty array validation detects empty array
test('VALIDATION_030 - Verify empty array detection', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts?userId=999'
    );

    await expect(
        APIResponseValidator.validateNonEmptyArray(response)
    ).rejects.toThrow(
        'Expected API response array to contain at least one item'
    );
});