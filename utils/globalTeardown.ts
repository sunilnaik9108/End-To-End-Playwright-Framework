
import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {

    console.log('GLOBAL TEARDOWN: Test execution completed');

    console.log('Projects executed:', config.projects.length);

}

export default globalTeardown;
