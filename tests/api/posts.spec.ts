import postTestData from '../../test-data/api/createPost.json';
import putTestData from '../../test-data/api/updatePost.json';
import patchTestData from '../../test-data/api/patchPost.json';
import incompletePostTestData from '../../test-data/api/incompletePost.json';
import { APISchemaValidator } from '../../utils/APISchemaValidator';
import postSchema from '../../test-data/api/schemas/postSchema.json';
import createPostSchema from '../../test-data/api/schemas/createPostSchema.json';
import updatePostSchema from '../../test-data/api/schemas/updatePostSchema.json';
import patchPostSchema from '../../test-data/api/schemas/patchPostSchema.json';
import { APIResponseValidator } from '../../utils/APIResponseValidator';
import { API_BASE_URL } from '../../test-data/apiConfig';
import {
    
    
    getPostTestCases
} from '../../test-data/apiTestData';
import { test, expect } from '../../fixtures/apiFixtures';

test('API_001 - Verify GET request for a post', async ({ apiHelper }) => {

    const response = await apiHelper.get(`${API_BASE_URL}/posts/1`);

    const responseBody = await response.json();

    APIResponseValidator.validateStatus(response, 200);

    await APIResponseValidator.validateRequiredFields(
        response,
        ['userId', 'id', 'title', 'body']
    );

    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.body).toBeTruthy();

    await APISchemaValidator.validateSchema(response, postSchema);

});



test('API_002 - Verify POST request creates a post', async ({ apiHelper }) => {

    const response = await apiHelper.post(
        `${API_BASE_URL}/posts`,
        postTestData
    );

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.id).toBeTruthy();
    expect(responseBody.title).toBe('Playwright API Testing');
    expect(responseBody.body).toBe('Learning API automation using TypeScript');
    expect(responseBody.userId).toBe(1);

    await APISchemaValidator.validateSchema(response, createPostSchema);

});

test('API_003 - Verify PUT request updates a post', async ({ apiHelper}) => {

    const response = await apiHelper.put(
    `${API_BASE_URL}/posts/1`,
    putTestData
);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('Updated Playwright Title');
    expect(responseBody.body).toBe('Updated post body using PUT request');
    expect(responseBody.userId).toBe(1);
    await APISchemaValidator.validateSchema(response, updatePostSchema);

});




test('API_004 - Verify PATCH request updates selected fields', async ({ apiHelper }) => {

    const response = await apiHelper.patch(
    `${API_BASE_URL}/posts/1`,
    patchTestData
);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('Updated title using PATCH');
    await APISchemaValidator.validateSchema(response, patchPostSchema);

});

test('API_005 - Verify DELETE request deletes a post', async ({ apiHelper }) => {

    const response = await apiHelper.delete(
    `${API_BASE_URL}/posts/1`
);

    expect(response.status()).toBe(200);

});


test('API_006 - Verify GET request with invalid post ID', async ({ apiHelper }) => {

    const response = await apiHelper.get(
    `${API_BASE_URL}/posts/9999`
);

    expect(response.status()).toBe(404);

});


test('API_007 - Verify GET request with invalid post ID format', async ({ apiHelper }) => {

    const response = await apiHelper.get(
    `${API_BASE_URL}/posts/abc`
);

    expect(response.status()).toBe(404);

});


test('API_008 - Verify POST request with incomplete data', async ({ apiHelper }) => {

    const response = await apiHelper.post(
    `${API_BASE_URL}/posts`,
    incompletePostTestData
);

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Incomplete API Post');
    expect(responseBody.userId).toBeUndefined();

});


test('API_009 - Verify response Content-Type header', async ({ apiHelper }) => {

    const response = await apiHelper.get(
    `${API_BASE_URL}/posts/1`
);

    APIResponseValidator.validateStatus(response, 200);

    APIResponseValidator.validateContentType(response);

});


test('API_010 - Verify API response time', async ({ apiHelper }) => {

    const startTime = Date.now();

    const response = await apiHelper.get(
    `${API_BASE_URL}/posts/1`
);

    const endTime = Date.now();

    const responseTime = endTime - startTime;

    console.log(`API Response Time: ${responseTime} ms`);

    expect(response.status()).toBe(200);
    expect(responseTime).toBeLessThan(10000);

});

for (const testData of getPostTestCases) {

    test(`API_GET_DATA_${testData.postId} - Verify GET request for post ${testData.postId}`, async ({ apiHelper }) => {

        const response = await apiHelper.get(
            `${API_BASE_URL}/posts/${testData.postId}`
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id).toBe(testData.postId);
        expect(responseBody.userId).toBe(testData.expectedUserId);
        expect(responseBody.title).toBeTruthy();
        expect(responseBody.body).toBeTruthy();

        await APISchemaValidator.validateSchema(response, postSchema);

    });

}




