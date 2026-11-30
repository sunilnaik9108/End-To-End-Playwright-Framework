
import { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {

    console.log('GLOBAL SETUP: Test execution is starting');

    console.log('Base URL:', config.projects[0].use.baseURL);

}

export default globalSetup;
