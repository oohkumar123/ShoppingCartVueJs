import { createStore } from "vuex";

export default createStore({
    state: {
        cart: [],
        
        categories: [
            {id: 'all',title: 'All Widgets'},
            {id: '123',title: 'Fabulous Widgets'},
            {id: '456',title: 'Great Widgets'},
            {id: '789',title: 'Ok Widgets'},
        ],
        
        products: [
            { id: 1, name: "Fabulous Widget Pro", price: 100, desc: "Twin-gear drive widget with a brushed finish. Our best seller for heavy daily use.", cat_id: 123, img: `${process.env.BASE_URL}img/widgets/widget-1.svg` },
            { id: 2, name: "Fabulous Widget Max", price: 150, desc: "Ten-tooth gear train for extra torque, with a sealed housing that keeps dust out.", cat_id: 123, img: `${process.env.BASE_URL}img/widgets/widget-2.svg` },
            { id: 3, name: "Fabulous Widget Ultra", price: 200, desc: "The top of the range: twelve-tooth precision gearing and a lifetime guarantee.", cat_id: 123, img: `${process.env.BASE_URL}img/widgets/widget-3.svg` },
            { id: 4, name: "Great Widget Mini", price: 90, desc: "Compact single-dial control widget that fits where larger models can't.", cat_id: 456, img: `${process.env.BASE_URL}img/widgets/widget-4.svg` },
            { id: 5, name: "Great Widget Duo", price: 80, desc: "Two independent dials let you run a pair of settings side by side.", cat_id: 456, img: `${process.env.BASE_URL}img/widgets/widget-5.svg` },
            { id: 6, name: "Great Widget Trio", price: 70, desc: "Three-dial control for workshops that need to fine-tune everything.", cat_id: 456, img: `${process.env.BASE_URL}img/widgets/widget-6.svg` },
            { id: 7, name: "Ok Widget Basic", price: 90, desc: "A simple three-port widget that does the job without any fuss.", cat_id: 789, img: `${process.env.BASE_URL}img/widgets/widget-7.svg` },
            { id: 8, name: "Ok Widget Plus", price: 80, desc: "Four ports and a sturdier stem than the Basic, for a little more room to grow.", cat_id: 789, img: `${process.env.BASE_URL}img/widgets/widget-8.svg` },
            { id: 9, name: "Ok Widget Extra", price: 70, desc: "Five ports, our most flexible everyday widget at an easy price.", cat_id: 789, img: `${process.env.BASE_URL}img/widgets/widget-9.svg` },
        ],
        
        sales: [],
        
        orderId: 0,

        cartQuantity: 0
    },
    
    getters: {
        getProducts(state) {
            return state.products;
        },
        getCategories(state) {
            return state.categories;
        },
        getCart(state) {;
            return state.cart;
        },
        getProduct: (state) => (id) =>  {
            return state.products.filter((p)=> p.id==id)[0];
        },
        getSales: (state) => (orderId) =>  {
            return state.sales.filter((s)=> s.orderId==orderId)[0];
        },
        getSaleList: (state) => {
            return state.sales
        },
        getOrderId: (state) => {
            return state.orderId;
        }
    },
    
    mutations: {
        addSale(state, sale) {
            state.orderId = sale.orderId = state.sales.length+1;
            state.sales.push(sale);
        },
        
        addProductToCart(state, id) {

            let flag = true;
            
            for (let i = 0; i < state.cart.length; i++) {
                if (state.cart[i].id==id) {
                    state.cart[i].quantity++;
                    flag=false;
                    break;
                }
            }
            
            if (flag) state.cart.push({ id:Number(id), quantity:1})
            state.cartQuantity = state.cart.length;
        },
        
        updateCart(state, product) {
            let objIndex = state.cart.findIndex((obj => obj.id == product.id));
            
            if (product.quantity == 0) {
                state.cart = state.cart.filter((item, index) => index != objIndex)
            } else {
                state.cart[objIndex].quantity = product.quantity;
            }
            state.cartQuantity = state.cart.length;


        }
    },
    
    actions: {
        testAction () {
            return 'test';
        }

    },
    modules: {},
});
