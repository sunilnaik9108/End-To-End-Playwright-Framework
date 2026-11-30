
import { test } from '@playwright/test';

test.beforeEach(async () => {
    console.log('1. Outside Describe - BeforeEach');
});

test.afterEach(async () => {
    console.log('6. Outside Describe - AfterEach');
});

test.describe('Parent Describe', () => {

    test.beforeEach(async () => {
        console.log('2. Parent Describe - BeforeEach');
    });

    test.afterEach(async () => {
        console.log('5. Parent Describe - AfterEach');
    });

    test.describe('Nested Describe', () => {

        test.beforeEach(async () => {
            console.log('3. Nested Describe - BeforeEach');
        });

        test.afterEach(async () => {
            console.log('4. Nested Describe - AfterEach');
        });

        test('HOOK_ORDER_001 - Verify execution order', async () => {
            console.log('TEST EXECUTION');
        });

    });

});
