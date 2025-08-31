import { APIResponse, TestInfo } from '@playwright/test';

export async function attachApiDetails(
    testInfo: TestInfo,
    requestDetails: any,
    response: APIResponse
) {
    await testInfo.attach('Request', {
        body: JSON.stringify(requestDetails, null, 2),
        contentType: 'application/json',
    });
    await testInfo.attach('Response Status', {
        body: response.status().toString(),
        contentType: 'text/plain',
    });
    const responseBody = await response.text();
    await testInfo.attach('Response Body', {
        body: responseBody,
        contentType: 'application/json',
    });
}