import { createServer } from 'node:http';

import { test, expect } from '../../fixtures/apiFixtures';
import { API_TOKEN } from '../../test-data/apiConfig';



async function startHeaderCaptureServer(
    onAuthorization: (value: string | undefined) => void,
    validateToken: boolean = false
) {
    const server = createServer((req, res) => {

        const authorization = req.headers.authorization;

        onAuthorization(authorization);

        // Authentication validation is enabled only when requested
        if (
            validateToken &&
            authorization !== 'Bearer valid_test_token'
        ) {
            res.writeHead(401, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                error: 'Unauthorized'
            }));

            return;
        }

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            success: true
        }));
    });

    await new Promise<void>((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });

    const address = server.address();

    if (!address || typeof address === 'string') {
        throw new Error('Unable to start mock API server');
    }

    return {
        url: `http://127.0.0.1:${address.port}/capture`,

        close: async () => {
            await new Promise<void>((resolve, reject) => {
                server.close(error => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve();
                    }
                });
            });
        }
    };
}



// AUTH_001 - Verify actual outgoing default Authorization header
test('AUTH_001 - Verify actual outgoing Authorization header', async ({ apiHelper }) => {

    let receivedAuthorization: string | undefined;

    const mockServer = await startHeaderCaptureServer(value => {
        receivedAuthorization = value;
    });

    try {

        const response = await apiHelper.get(mockServer.url);

        expect(response.status()).toBe(200);

        expect(receivedAuthorization).toBe(
            API_TOKEN ? `Bearer ${API_TOKEN}` : undefined
        );

    } finally {
        await mockServer.close();
    }

});

// AUTH_002 - Verify custom Authorization header overrides default
test('AUTH_002 - Verify custom Authorization header overrides default', async ({ apiHelper }) => {

    let receivedAuthorization: string | undefined;

    const customToken = 'test_custom_token';

    const mockServer = await startHeaderCaptureServer(value => {
        receivedAuthorization = value;
    });

    try {

        const response = await apiHelper.get(
            mockServer.url,
            {
                Authorization: `Bearer ${customToken}`
            }
        );

        expect(response.status()).toBe(200);

        expect(receivedAuthorization).toBe(
            `Bearer ${customToken}`
        );

    } finally {
        await mockServer.close();
    }

});




// AUTH_003 - Verify Authorization header is absent when token is missing
test('AUTH_003 - Verify Authorization header is absent when token is missing', async ({ apiHelper }) => {

    test.skip(
        Boolean(API_TOKEN),
        'This test requires API_TOKEN to be empty'
    );

    let receivedAuthorization: string | undefined;

    const mockServer = await startHeaderCaptureServer(value => {
        receivedAuthorization = value;
    });

    try {

        const response = await apiHelper.get(mockServer.url);

        expect(response.status()).toBe(200);

        expect(receivedAuthorization).toBeUndefined();

    } finally {
        await mockServer.close();
    }

});

// AUTH_004 - Verify API rejects an invalid Bearer Token
test('AUTH_004 - Verify API returns 401 for invalid token', async ({ apiHelper }) => {

    let receivedAuthorization: string | undefined;

    const mockServer = await startHeaderCaptureServer(value => {
    receivedAuthorization = value;
}, true);

    try {

        const response = await apiHelper.get(
            mockServer.url,
            {
                Authorization: 'Bearer invalid_test_token'
            }
        );

        expect(response.status()).toBe(401);

        expect(receivedAuthorization).toBe(
            'Bearer invalid_test_token'
        );

        const responseBody = await response.json();

        expect(responseBody).toEqual({
            error: 'Unauthorized'
        });

    } finally {
        await mockServer.close();
    }

});


// AUTH_005 - Verify valid Bearer Token returns 200
test('AUTH_005 - Verify API accepts valid Bearer Token', async ({ apiHelper }) => {

    let receivedAuthorization: string | undefined;

    const mockServer = await startHeaderCaptureServer(value => {
        receivedAuthorization = value;
    }, true);

    try {

        const response = await apiHelper.get(
            mockServer.url,
            {
                Authorization: 'Bearer valid_test_token'
            }
        );

        expect(response.status()).toBe(200);

        expect(receivedAuthorization).toBe(
            'Bearer valid_test_token'
        );

        expect(await response.json()).toEqual({
            success: true
        });

    } finally {
        await mockServer.close();
    }

});

