
import { test } from '@playwright/test';

test.describe('Multiple Hooks Demo', () => {

    test.beforeEach(async () => {
        console.log('BeforeEach - 1');
    });

    test.beforeEach(async () => {
        console.log('BeforeEach - 2');
    });

    test.afterEach(async () => {
        console.log('AfterEach - 1');
    });

    test.afterEach(async () => {
        console.log('AfterEach - 2');
    });

    test('HOOK_MULTI_001 - First test', async () => {
        console.log('Test 1 execution');
    });

    test('HOOK_MULTI_002 - Second test', async () => {
        console.log('Test 2 execution');
    });

});
