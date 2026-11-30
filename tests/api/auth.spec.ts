
import { test, expect } from '../../fixtures/apiFixtures';
import loginCredentials from '../../test-data/auth/loginCredentials.json';
import invalidLoginCredentials from '../../test-data/auth/invalidLoginCredentials.json';

const AUTH_BASE_URL = 'https://dummyjson.com';

test('AUTH_001 - Verify successful login', async ({ apiHelper }) => {

    const response = await apiHelper.post(
        `${AUTH_BASE_URL}/auth/login`,
        loginCredentials
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.username).toBe('emilys');
    expect(responseBody.accessToken).toBeTruthy();
    expect(typeof responseBody.accessToken).toBe('string');
    expect(responseBody.accessToken.split('.')).toHaveLength(3);
    expect(responseBody.refreshToken).toBeTruthy();

});


test('AUTH_002 - Verify login with invalid credentials', async ({ apiHelper }) => {

    const response = await apiHelper.post(
        `${AUTH_BASE_URL}/auth/login`,
        invalidLoginCredentials
    );

    expect(response.status()).toBe(400);

    const responseBody = await response.json();

    expect(responseBody.message).toBeTruthy();
    expect(responseBody.accessToken).toBeUndefined();

});

