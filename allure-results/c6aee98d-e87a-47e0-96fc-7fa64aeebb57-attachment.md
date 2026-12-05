# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-crud-workflows.spec.ts >> FakeStore API CRUD Workflows >> User CRUD workflow @master @sanity @end-to-end @api
- Location: tests\api\fakestore-crud-workflows.spec.ts:35:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 11
Received: undefined
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import dotenv from 'dotenv';
  3  | import { Routes } from '../../api/endpoints/routes';
  4  | import { RandomDataUtil } from '../../utils/dataGenerator';
  5  | 
  6  | dotenv.config();
  7  | 
  8  | test.describe.serial('FakeStore API CRUD Workflows', () => {
  9  |     const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  10 |     const USER_ID = Number(process.env.USER_ID ?? 1);
  11 | 
  12 |     test('Product CRUD workflow @master @sanity @end-to-end @api', async ({ request }) => {
  13 |         const createPayload = RandomDataUtil.generateProductPayload();
  14 |         const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createPayload });
  15 |         expect(createResponse.status()).toBe(201);
  16 | 
  17 |         const created = await createResponse.json();
  18 |         expect(typeof created.id).toBe('number');
  19 | 
  20 |         const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
  21 |         const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(created.id));
  22 |         const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
  23 |         expect(updateResponse.status()).toBe(200);
  24 | 
  25 |         const updated = await updateResponse.json();
  26 |         expect(updated.id).toBe(created.id);
  27 |         expect(updated.title).toBe(updatePayload.title);
  28 |         expect(updated.price).toBe(updatePayload.price);
  29 | 
  30 |         const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(created.id));
  31 |         const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  32 |         expect(deleteResponse.status()).toBe(200);
  33 |     });
  34 | 
  35 |     test('User CRUD workflow @master @sanity @end-to-end @api', async ({ request }) => {
  36 |         const createPayload = RandomDataUtil.generateUserPayload();
  37 |         const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createPayload });
  38 |         expect(createResponse.status()).toBe(201);
  39 | 
  40 |         const created = await createResponse.json();
  41 |         expect(typeof created.id).toBe('number');
  42 | 
  43 |         const updatePayload = RandomDataUtil.generateUserUpdatePayload();
  44 |         const updateRoute = Routes.UPDATE_USER.replace('{id}', String(created.id));
  45 |         const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
  46 |         expect(updateResponse.status()).toBe(200);
  47 | 
  48 |         const updated = await updateResponse.json();
> 49 |         expect(updated.id).toBe(created.id);
     |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  50 |         expect(updated.username).toBe(updatePayload.username);
  51 |         expect(updated.email).toBe(updatePayload.email);
  52 | 
  53 |         const deleteRoute = Routes.DELETE_USER.replace('{id}', String(created.id));
  54 |         const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  55 |         expect(deleteResponse.status()).toBe(200);
  56 |     });
  57 | 
  58 |     test('Cart CRUD workflow @master @sanity @end-to-end @api', async ({ request }) => {
  59 |         const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
  60 |         const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createPayload });
  61 |         expect(createResponse.status()).toBe(201);
  62 | 
  63 |         const created = await createResponse.json();
  64 |         expect(typeof created.id).toBe('number');
  65 |         expect(created.userId).toBe(createPayload.userId);
  66 |         expect(created.products).toEqual(createPayload.products);
  67 | 
  68 |         const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
  69 |         updatePayload.products[0].quantity += 1;
  70 |         const updateRoute = Routes.UPDATE_CART.replace('{id}', String(created.id));
  71 |         const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
  72 |         expect(updateResponse.status()).toBe(200);
  73 | 
  74 |         const updated = await updateResponse.json();
  75 |         expect(updated.id).toBe(created.id);
  76 |         expect(updated.products).toEqual(updatePayload.products);
  77 | 
  78 |         const deleteRoute = Routes.DELETE_CART.replace('{id}', String(created.id));
  79 |         const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
  80 |         expect(deleteResponse.status()).toBe(200);
  81 |     });
  82 | });
  83 | 
```