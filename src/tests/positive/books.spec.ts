import { test, expect } from '@playwright/test';
import { getAccessToken } from '../../utils/auth';
import { devConfig } from '../../config/dev.env';
import { getBookPayload } from '../../utils/payloadGenerator';
import { attachApiDetails } from '../../utils/reportHelper';
let accessToken: string;
let createdBookId: number;

test.beforeAll(async () => {
    accessToken = await getAccessToken(
        devConfig.baseUrl,
        devConfig.username,
        devConfig.password
    );
});

test.describe('Positive Book API Tests', () => {
    test('1. verify create book api', async ({ request },testInfo) => {
        const payload = getBookPayload();
        const response = await request.post('/books', {
            data: payload,
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        await attachApiDetails(testInfo, { url: '/books', method: 'POST', payload }, response);
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(responseBody).toEqual(payload);

        // Store the created book's id for later tests
        createdBookId = responseBody.id;

        const headers = response.headers();
        expect(headers).toHaveProperty('date');
        expect(headers).toHaveProperty('server', 'uvicorn');
        expect(headers).toHaveProperty('content-length');
        expect(headers).toHaveProperty('content-type', 'application/json');
    });

    test('2. verify get book by ID api', async ({ request }) => {
        // Use the id from the previous test
        const response = await request.get(`/books/${createdBookId}`, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty('id', createdBookId);
    });

    test('3. verify update book api', async ({ request }) => {
        const updatedBook = getBookPayload({ name: "Updated Book Name" });
        const response = await request.put(`/books/${createdBookId}`, {
            data: updatedBook,
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        createdBookId = responseBody.id;
        expect(responseBody.name).toBe(updatedBook.name);
    });

     test('4. verify get all books api', async ({ request }) => {
        const response = await request.get('/books', {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody)).toBe(true);
        expect(responseBody.length).toBeGreaterThan(0); // At least one book exists
    });

   test('5. verify delete book api', async ({ request },testInfo) => {
   
        const response = await request.delete(`/books/${createdBookId}`, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        await attachApiDetails(testInfo, { url: `/books/${createdBookId}`, method: 'Delete' }, response);
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(responseBody).toEqual({ message: "Book deleted successfully" });

        // Verify the book is actually deleted by trying to get it by ID
        const getResponse = await request.get(`/books/${createdBookId}`, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });
        
        expect(getResponse.status()).toBe(404);
    });
});