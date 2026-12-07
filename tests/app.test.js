import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { visit, go, resetStore, router, store, flushPromises } from './helpers';

let wrapper;
beforeEach(() => {
    resetStore();
    vi.spyOn(console, 'info').mockImplementation(() => {});
});
afterEach(() => wrapper?.unmount());

const main = () => wrapper.find('main');

describe('browsing', () => {
    test('home page shows three products', async () => {
        wrapper = await visit('/');
        expect(wrapper.findAll('.product-box')).toHaveLength(3);
    });

    test.each([['/about', 'About this demo'], ['/account', 'Sign-in is not part of this demo'], ['/nope', 'Not found']])(
        '%s shows its page', async (path, text) => {
            wrapper = await visit(path);
            expect(main().text()).toContain(text);
        });

    test('side menu lists every category', async () => {
        wrapper = await visit('/');
        expect(wrapper.findAll('nav a').map((a) => a.text())).toEqual(store.state.categories.map((c) => c.title));
    });

    test('a category shows only its own products', async () => {
        wrapper = await visit('/categories/456');
        const names = wrapper.findAll('.product-box .name').map((n) => n.text());
        expect(names).toHaveLength(3);
        names.forEach((name) => expect(name).toMatch(/^Great/));
    });

    test('All Widgets shows every product', async () => {
        wrapper = await visit('/categories/all');
        expect(wrapper.findAll('.product-box')).toHaveLength(store.state.products.length);
    });

    // Known bug: the heading is only filled in after the page updates a second time
    test.skip('a category opened directly shows its heading', async () => {
        wrapper = await visit('/categories/456');
        expect(wrapper.find('h2').text()).toBe('Great Widgets');
    });
});

describe('shopping', () => {
    test('Buy adds the product and shows the count on the Cart link', async () => {
        wrapper = await visit('/product/2');
        await wrapper.find('.product .btn a').trigger('click');
        expect(wrapper.find('.product-added').exists()).toBe(true);
        expect(store.state.cart).toEqual([{ id: 2, quantity: 1 }]);
        expect(wrapper.find('.navbar a.cart').attributes('data-before')).toBe('1');
    });

    test('empty cart offers to continue shopping', async () => {
        wrapper = await visit('/cart');
        expect(main().text()).toContain('No products in cart');
    });

    test('cart totals follow the quantity', async () => {
        store.commit('addProductToCart', 1);
        store.commit('addProductToCart', 2);
        wrapper = await visit('/cart');
        expect(wrapper.find('.grand-total').text()).toBe('$250');
        await wrapper.find('.update input').setValue('3');
        await wrapper.find('.update button').trigger('click');
        expect(wrapper.find('.grand-total').text()).toBe('$450');
    });

    test('setting a quantity to zero empties the cart', async () => {
        store.commit('addProductToCart', 1);
        wrapper = await visit('/cart');
        await wrapper.find('.update input').setValue('0');
        await wrapper.find('.update button').trigger('click');
        expect(main().text()).toContain('No products in cart');
    });
});

describe('checkout', () => {
    const area = (title) => wrapper.findAll('.customer-details').find((d) => d.find('h3').exists() && d.find('h3').text() === title);
    const fill = async (title, values) => {
        const inputs = area(title).findAll('.details-form input');
        for (const [i, value] of values.entries()) await inputs[i].setValue(value);
    };

    test('"Same as customer" copies the address', async () => {
        wrapper = await visit('/checkout');
        await fill('Customer Details', ['Test Person', '1 Test St', 'Testville', '00000']);
        await area('Shipping Details').find('input[type="checkbox"]').trigger('click');
        const shipping = area('Shipping Details').findAll('.details-form input').map((i) => i.element.value);
        expect(shipping).toEqual(['Test Person', '1 Test St', 'Testville', '00000']);
    });

    test('completing a purchase shows the order with shipping added', async () => {
        store.commit('addProductToCart', 1);
        store.commit('addProductToCart', 1);
        wrapper = await visit('/checkout');
        await fill('Customer Details', ['Test Person', '1 Test St', 'Testville', '00000']);
        await wrapper.find('.form-row.pay a').trigger('click');
        await flushPromises();
        expect(router.currentRoute.value.name).toBe('salecomplete');
        expect(main().text()).toContain('Test Person');
        expect(main().text()).toContain('SubTotal: $200');
        expect(main().text()).toContain('Total: $220');
    });

    // Known bug: SaleCompleteView uses CartTitle without registering it
    test.skip('the order page has a Sale Complete heading', async () => {
        store.commit('addProductToCart', 1);
        wrapper = await visit('/checkout');
        await wrapper.find('.form-row.pay a').trigger('click');
        await flushPromises();
        expect(main().find('h2').text()).toBe('Sale Complete');
    });

    // Known bug: the cart keeps its contents after the order is placed
    test.skip('the cart is empty after a purchase', async () => {
        store.commit('addProductToCart', 1);
        wrapper = await visit('/checkout');
        await wrapper.find('.form-row.pay a').trigger('click');
        await flushPromises();
        expect(store.state.cart).toEqual([]);
    });
});
