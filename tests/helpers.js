import { mount, flushPromises } from '@vue/test-utils';
import App from '@/App.vue';
import router from '@/router';
import store from '@/store';

const initialState = JSON.stringify(store.state);

// Mount the whole app at a given address with an empty cart
export async function visit(path = '/') {
    router.push(path);
    await router.isReady();
    await flushPromises();
    return mount(App, { global: { plugins: [store, router] } });
}

export async function go(path) {
    await router.push(path);
    await flushPromises();
}

export function resetStore() {
    store.replaceState(JSON.parse(initialState));
}

export { router, store, flushPromises };
