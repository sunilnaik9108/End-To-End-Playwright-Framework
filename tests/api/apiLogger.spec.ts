
import { test, expect } from '@playwright/test';
import { APILogger } from '../../utils/APILogger';

test('LOGGER_001 - Verify sensitive headers and body fields are masked', async () => {

    const originalLog = console.log;
    const capturedLogs: string[] = [];

    console.log = (...args: unknown[]) => {
        capturedLogs.push(
            args.map(arg =>
                typeof arg === 'string' ? arg : JSON.stringify(arg)
            ).join(' ')
        );
    };

    try {
        APILogger.logRequest(
            'POST',
            'https://example.com/api/users',
            {
                Authorization: 'Bearer secret123',
                'Content-Type': 'application/json',
                'X-API-Key': 'my-secret-key'
            },
            {
                username: 'testuser',
                password: 'Test@123',
                accessToken: 'abc123',
                profile: {
                    email: 'test@example.com'
                }
            }
        );
    } finally {
        console.log = originalLog;
    }

    const output = capturedLogs.join('\n');

    // Verify secrets are not exposed
    expect(output).not.toContain('Bearer secret123');
    expect(output).not.toContain('my-secret-key');
    expect(output).not.toContain('Test@123');
    expect(output).not.toContain('abc123');

    // Verify sensitive values are masked
    expect(output).toContain('********');

    // Verify non-sensitive information remains visible
    expect(output).toContain('testuser');
    expect(output).toContain('test@example.com');
});


test('LOGGER_002 - Verify request and response body logging can be disabled', async () => {

    const originalLog = console.log;
    const originalRequestSetting = APILogger.config.logRequestBody;
    const originalResponseSetting = APILogger.config.logResponseBody;

    const capturedLogs: string[] = [];

    console.log = (...args: unknown[]) => {
        capturedLogs.push(
            args.map(arg =>
                typeof arg === 'string' ? arg : JSON.stringify(arg)
            ).join(' ')
        );
    };

    try {
        // Disable request and response body logging
        APILogger.config.logRequestBody = false;
        APILogger.config.logResponseBody = false;

        // Log request
        APILogger.logRequest(
            'POST',
            'https://example.com/api/users',
            { 'Content-Type': 'application/json' },
            { password: 'Secret123' }
        );

        // Simulate an API response
        const mockResponse = {
            status: () => 200,
            statusText: () => 'OK',
            json: async () => ({ password: 'Secret123' })
        } as unknown as import('@playwright/test').APIResponse;

        await APILogger.logResponse(mockResponse, 150);

    } finally {
        // Restore original settings and console
        APILogger.config.logRequestBody = originalRequestSetting;
        APILogger.config.logResponseBody = originalResponseSetting;
        console.log = originalLog;
    }

    const output = capturedLogs.join('\n');

    expect(output).toContain('Request Body: [Logging Disabled]');
    expect(output).toContain('Response Body: [Logging Disabled]');

    // Verify sensitive body data was never printed
    expect(output).not.toContain('Secret123');
});
