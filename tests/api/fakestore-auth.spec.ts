import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

test.describe('FakeStore Authentication API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const env = dotenv.config().parsed;
    const username = env?.USERNAME || 'mor_2314';
    const password = env?.PASSWORD || '83r5^_';

    test('POST - Successful login @master @sanity @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username, password },
        });

        expect(response.status(), 'Valid login should return 201').toBe(201);

        const body = await response.json();
        expect(typeof body.token).toBe('string');
        expect(body.token.length).toBeGreaterThan(0);
    });

    test('POST - Invalid login @master @regression @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: 'invalid-user', password: 'invalid-password' },
        });

        expect(response.status(), 'Invalid login should return 401').toBe(401);
        expect(await response.text()).toBe('username or password is incorrect');
    });
});
