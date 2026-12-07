import { describe, test, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import { store, resetStore } from './helpers';

beforeEach(resetStore);
const cart = () => store.state.cart;

describe('product data', () => {
    test('every product has a unique id, a price and a real category', () => {
        const { products, categories } = store.state;
        expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
        const categoryIds = categories.map((c) => c.id);
        products.forEach((p) => {
            expect(p.price).toBeGreaterThan(0);
            expect(categoryIds).toContain(String(p.cat_id));
        });
    });

    test('every product image file exists', () => {
        store.state.products.forEach((p) => {
            expect(fs.existsSync(`public/${p.img.replace('/ShoppingCartVueJs/', '')}`), p.img).toBe(true);
        });
    });
});

describe('cart', () => {
    test('adding a product creates one line', () => {
        store.commit('addProductToCart', 1);
        expect(cart()).toEqual([{ id: 1, quantity: 1 }]);
        expect(store.state.cartQuantity).toBe(1);
    });

    test('adding the same product again raises its quantity', () => {
        store.commit('addProductToCart', 1);
        store.commit('addProductToCart', '1');
        expect(cart()).toEqual([{ id: 1, quantity: 2 }]);
    });

    test('updating changes the quantity', () => {
        store.commit('addProductToCart', 1);
        store.commit('updateCart', { id: 1, quantity: 5 });
        expect(cart()[0].quantity).toBe(5);
    });

    test('a quantity of zero removes only that product', () => {
        store.commit('addProductToCart', 1);
        store.commit('addProductToCart', 2);
        store.commit('updateCart', { id: 1, quantity: '0' });
        expect(cart()).toEqual([{ id: 2, quantity: 1 }]);
        expect(store.state.cartQuantity).toBe(1);
    });
});

describe('orders', () => {
    test('each sale gets the next order number', () => {
        store.commit('addSale', {});
        store.commit('addSale', {});
        expect(store.getters.getOrderId).toBe(2);
        expect(store.getters.getSales('2').orderId).toBe(2);
    });
});
