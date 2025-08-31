import { APIRequestContext, request } from '@playwright/test';

export async function getAccessToken(baseURL: string, email: string, password: string): Promise<string> {
    const apiRequest = await request.newContext({ baseURL });
    const response = await apiRequest.post('/login', {
        data: {
            id: 0,
            email,
            password,
        },
    });
    if (response.ok()) {
        const body = await response.json();
        return body.access_token;
    }
    throw new Error(`Failed to get access token: ${response.status()}`);
}