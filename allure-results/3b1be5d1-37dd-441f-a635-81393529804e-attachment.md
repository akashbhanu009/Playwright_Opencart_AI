# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-users.spec.ts >> FakeStore Users API Tests >> PUT - Update user @master @regression @api
- Location: tests\api\fakestore-users.spec.ts:69:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: undefined
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import dotenv from 'dotenv';
  3   | import Ajv from 'ajv';
  4   | import { Routes } from '../../api/endpoints/routes';
  5   | import { RandomDataUtil } from '../../utils/dataGenerator';
  6   | import { DataProvider } from '../../utils/DataReader';
  7   | 
  8   | dotenv.config();
  9   | 
  10  | test.describe('FakeStore Users API Tests', () => {
  11  |     const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  12  |     const USER_ID = Number(process.env.USER_ID ?? 1);
  13  |     const LIMIT = Number(process.env.LIMIT ?? 3);
  14  | 
  15  |     test('GET - All users @master @sanity @api', async ({ request }) => {
  16  |         const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
  17  |         expect(response.status()).toBe(200);
  18  | 
  19  |         const body = await response.json();
  20  |         expect(Array.isArray(body)).toBeTruthy();
  21  |         expect(body.length).toBeGreaterThan(0);
  22  |     });
  23  | 
  24  |     test('GET - User by ID @master @sanity @api', async ({ request }) => {
  25  |         const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
  26  |         const response = await request.get(`${BASE_URL}${route}`);
  27  |         expect(response.status()).toBe(200);
  28  | 
  29  |         const body = await response.json();
  30  |         expect(body.id).toBe(USER_ID);
  31  |         expect(typeof body.username).toBe('string');
  32  |         expect(typeof body.email).toBe('string');
  33  |     });
  34  | 
  35  |     test('GET - Users with limit @master @sanity @api', async ({ request }) => {
  36  |         const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
  37  |         const response = await request.get(`${BASE_URL}${route}`);
  38  |         expect(response.status()).toBe(200);
  39  | 
  40  |         const body = await response.json();
  41  |         expect(Array.isArray(body)).toBeTruthy();
  42  |         expect(body).toHaveLength(LIMIT);
  43  |     });
  44  | 
  45  |     for (const order of ['asc', 'desc'] as const) {
  46  |         test(`GET - Users sorted ${order} @master @regression @api`, async ({ request }) => {
  47  |             const route = Routes.GET_USERS_SORTED.replace('{order}', order);
  48  |             const response = await request.get(`${BASE_URL}${route}`);
  49  |             expect(response.status()).toBe(200);
  50  | 
  51  |             const body = await response.json();
  52  |             const ids = body.map((user: { id: number }) => user.id);
  53  |             const sortedIds = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
  54  |             expect(ids).toEqual(sortedIds);
  55  |         });
  56  |     }
  57  | 
  58  |     test('POST - Create user @master @regression @api', async ({ request }) => {
  59  |         const payload = RandomDataUtil.generateUserPayload();
  60  |         const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
  61  |         expect(response.status()).toBe(201);
  62  | 
  63  |         const body = await response.json();
  64  |         expect(typeof body.id).toBe('number');
  65  |         expect(body.username).toBe(payload.username);
  66  |         expect(body.email).toBe(payload.email);
  67  |     });
  68  | 
  69  |     test('PUT - Update user @master @regression @api', async ({ request }) => {
  70  |         const payload = RandomDataUtil.generateUserUpdatePayload();
  71  |         const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
  72  |         const response = await request.put(`${BASE_URL}${route}`, { data: payload });
  73  |         expect(response.status()).toBe(200);
  74  | 
  75  |         const body = await response.json();
> 76  |         expect(body.id).toBe(USER_ID);
      |                         ^ Error: expect(received).toBe(expected) // Object.is equality
  77  |         expect(body.username).toBe(payload.username);
  78  |         expect(body.email).toBe(payload.email);
  79  |     });
  80  | 
  81  |     test('DELETE - User @master @regression @api', async ({ request }) => {
  82  |         const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));
  83  |         const response = await request.delete(`${BASE_URL}${route}`);
  84  |         expect(response.status()).toBe(200);
  85  |         expect(await response.json()).toBeTruthy();
  86  |     });
  87  | 
  88  |     test('JSON Schema - User response @master @sanity @api', async ({ request }) => {
  89  |         const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
  90  |         const response = await request.get(`${BASE_URL}${route}`);
  91  |         expect(response.status()).toBe(200);
  92  | 
  93  |         const body = await response.json();
  94  |         const schema = DataProvider.readJson('./api/schemas/user_api_schema.json');
  95  |         const validate = new Ajv({ allErrors: true }).compile(schema);
  96  |         const isValid = validate(body);
  97  | 
  98  |         expect(isValid, JSON.stringify(validate.errors)).toBeTruthy();
  99  |     });
  100 | });
  101 | 
```