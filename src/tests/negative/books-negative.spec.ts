import { test, expect } from '@playwright/test';
import { getAccessToken } from '../../utils/auth';
import { devConfig } from '../../config/dev.env';
import { getBookPayload } from '../../utils/payloadGenerator';
import { attachApiDetails } from '../../utils/reportHelper';

let accessToken: string;

test.beforeAll(async () => {
    accessToken = await getAccessToken(
        devConfig.baseUrl,
        devConfig.username,
        devConfig.password
    );
});

test.describe('Negative Book API Tests', () => {
    test('1. should not create a book with missing id', async ({ request }, testInfo) => {
        const payload = getBookPayload({ id: '' });
        const response = await request.post('/books', {
            data: payload,
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        await attachApiDetails(testInfo, { url: '/books', method: 'POST', payload }, response);
        expect(response.status()).toBe(500); 
    });



    test('2. should not create a book without authorization', async ({ request }, testInfo) => {
        const payload = getBookPayload();
        const response = await request.post('/books', {
            data: payload,
            // No Authorization header
        });
        await attachApiDetails(testInfo, { url: '/books', method: 'POST', payload }, response);
        expect(response.status()).toBe(403);
    });

    test('3. should not get a book with invalid id', async ({ request }, testInfo) => {
        const response = await request.get('/books/999999', {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        await attachApiDetails(testInfo, { url: '/books/999999', method: 'GET' }, response);
        expect(response.status()).toBe(404);
    });

    test('4. should not update a book with invalid id', async ({ request }, testInfo) => {
        const payload = getBookPayload({ name: "Invalid Update" });
        const response = await request.put('/books/999999', {
            data: payload,
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        await attachApiDetails(testInfo, { url: '/books/999999', method: 'PUT', payload }, response);
        expect(response.status()).toBe(404);
    });

    test('5. should not delete a book with invalid id', async ({ request }, testInfo) => {
        const response = await request.delete('/books/999999', {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        await attachApiDetails(testInfo, { url: '/books/999999', method: 'DELETE' }, response);
        expect(response.status()).toBe(404);
    });

    
});