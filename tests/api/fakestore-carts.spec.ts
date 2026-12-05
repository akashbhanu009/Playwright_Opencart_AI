import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('FakeStore Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const START_DATE = process.env.START_DATE || '2019-12-10';
    const END_DATE = process.env.END_DATE || '2020-12-31';

    test('GET - All carts @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
    });

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.id).toBe(CART_ID);
        expect(typeof body.userId).toBe('number');
        expect(Array.isArray(body.products)).toBeTruthy();
    });

    test('GET - Carts by date range @master @regression @api', async ({ request }) => {
        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE);
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        body.forEach((cart: { date: string }) => {
            const cartDate = new Date(cart.date);
            expect(cartDate >= new Date(`${START_DATE}T00:00:00.000Z`)).toBeTruthy();
            expect(cartDate <= new Date(`${END_DATE}T23:59:59.999Z`)).toBeTruthy();
        });
    });

    test('GET - User cart @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        body.forEach((cart: { userId: number }) => {
            expect(cart.userId).toBe(USER_ID);
        });
    });

    test('GET - Carts with limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body).toHaveLength(LIMIT);
    });

    for (const order of ['asc', 'desc'] as const) {
        test(`GET - Carts sorted ${order} @master @regression @api`, async ({ request }) => {
            const route = Routes.GET_CARTS_SORTED.replace('{order}', order);
            const response = await request.get(`${BASE_URL}${route}`);
            expect(response.status()).toBe(200);

            const body = await response.json();
            const ids = body.map((cart: { id: number }) => cart.id);
            const sortedIds = [...ids].sort((a, b) => order === 'asc' ? a - b : b - a);
            expect(ids).toEqual(sortedIds);
        });
    }

    test('POST - Create cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
        expect(response.status()).toBe(201);

        const body = await response.json();
        expect(typeof body.id).toBe('number');
        expect(body.userId).toBe(payload.userId);
        expect(body.products).toEqual(payload.products);
    });

    test('PUT - Update cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        payload.products[0].quantity = payload.products[0].quantity + 1;
        const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.id).toBe(CART_ID);
        expect(body.userId).toBe(payload.userId);
        expect(body.products).toEqual(payload.products);
    });

    test('DELETE - Cart @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        expect(await response.json()).toBeTruthy();
    });

    test('JSON Schema - Cart response @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        const schema = DataProvider.readJson('./api/schemas/cart_api_schema.json');
        const validate = new Ajv({ allErrors: true }).compile(schema);
        const isValid = validate(body);

        expect(isValid, JSON.stringify(validate.errors)).toBeTruthy();
    });
});
