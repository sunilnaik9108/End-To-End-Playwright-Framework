
import { test, expect } from '../../fixtures/customFixtures';

test.describe('Hooks and Fixtures Integration', () => {

    test.beforeAll(async () => {
        console.log('1. BeforeAll - Test suite started');
    });

    test.beforeEach(async () => {
        console.log('3. BeforeEach - Test setup started');
    });

    test.afterEach(async () => {
        console.log('5. AfterEach - Test cleanup completed');
    });

    test.afterAll(async () => {
        console.log('7. AfterAll - Test suite completed');
    });

    test('INTEGRATION_001 - Verify inventory page', async ({ loggedInPage }) => {

        console.log('4. Test execution started');

        await expect(loggedInPage).toHaveURL(/inventory\.html/);

        await expect(
            loggedInPage.getByText('Products', { exact: true })
        ).toBeVisible();

    });

});
