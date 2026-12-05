# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-auth.spec.ts >> FakeStore Authentication API Tests >> POST - Successful login @master @sanity @api
- Location: tests\api\fakestore-auth.spec.ts:12:5

# Error details

```
Error: Valid login should return 201

expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import dotenv from 'dotenv';
  3  | import { Routes } from '../../api/endpoints/routes';
  4  | 
  5  | dotenv.config();
  6  | 
  7  | test.describe('FakeStore Authentication API Tests', () => {
  8  |     const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  9  |     const username = process.env.USERNAME || 'mor_2314';
  10 |     const password = process.env.PASSWORD || '83r5^_';
  11 | 
  12 |     test('POST - Successful login @master @sanity @api', async ({ request }) => {
  13 |         const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
  14 |             data: { username, password },
  15 |         });
  16 | 
> 17 |         expect(response.status(), 'Valid login should return 201').toBe(201);
     |                                                                    ^ Error: Valid login should return 201
  18 | 
  19 |         const body = await response.json();
  20 |         expect(typeof body.token).toBe('string');
  21 |         expect(body.token.length).toBeGreaterThan(0);
  22 |     });
  23 | 
  24 |     test('POST - Invalid login @master @regression @api', async ({ request }) => {
  25 |         const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
  26 |             data: { username: 'invalid-user', password: 'invalid-password' },
  27 |         });
  28 | 
  29 |         expect(response.status(), 'Invalid login should return 401').toBe(401);
  30 |         expect(await response.text()).toBe('username or password is incorrect');
  31 |     });
  32 | });
  33 | 
```