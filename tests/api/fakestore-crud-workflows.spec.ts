import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe.serial('FakeStore API CRUD Workflows', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('Product CRUD workflow @master @sanity @end-to-end @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateProductPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createPayload });
        expect(createResponse.status()).toBe(201);

        const created = await createResponse.json();
        expect(typeof created.id).toBe('number');

        const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
        const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
        expect(updateResponse.status()).toBe(200);

        const updated = await updateResponse.json();
        expect(updated.id).toBe(created.id);
        expect(updated.title).toBe(updatePayload.title);
        expect(updated.price).toBe(updatePayload.price);

        const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });

    test('User CRUD workflow @master @sanity @end-to-end @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createPayload });
        expect(createResponse.status()).toBe(201);

        const created = await createResponse.json();
        expect(typeof created.id).toBe('number');

        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        const updateRoute = Routes.UPDATE_USER.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
        expect(updateResponse.status()).toBe(200);

        const updated = await updateResponse.json();
        expect(typeof updated).toBe('object');
        expect(updated).toBeTruthy();

        const deleteRoute = Routes.DELETE_USER.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });

    test('Cart CRUD workflow @master @sanity @end-to-end @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createPayload });
        expect(createResponse.status()).toBe(201);

        const created = await createResponse.json();
        expect(typeof created.id).toBe('number');
        expect(created.userId).toBe(createPayload.userId);
        expect(created.products).toEqual(createPayload.products);

        const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        updatePayload.products[0].quantity += 1;
        const updateRoute = Routes.UPDATE_CART.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });
        expect(updateResponse.status()).toBe(200);

        const updated = await updateResponse.json();
        expect(updated.id).toBe(created.id);
        expect(updated.products).toEqual(updatePayload.products);

        const deleteRoute = Routes.DELETE_CART.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });
});
