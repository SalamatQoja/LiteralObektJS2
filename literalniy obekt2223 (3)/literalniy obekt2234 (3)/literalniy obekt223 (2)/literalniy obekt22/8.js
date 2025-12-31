// 7. Реализуйте объект shoppingCart с методами addItem, removeItem, и getTotalPrice, которые управляют списком товаров и вычисляют общую стоимость.

let products = [
    {
        id: 1,
        title: 'LG 1254',
        price: 50000,
        description: 'morth company',
        img: ['1.jpg', '2.jpg'],
    },
    {
        id: 2,
        title: 'Samsung 235',
        price: 60000,
        description: 'Sourth company',
        img: ['2,jpg', '3.jpg'],
    },
    {
        id: 3,
        title: 'Toshiba 335',
        price: 50000,
        description: 'Japan company',
        img: ['1.jpg', '4.jpg'],
    },
    {
        id: 4,
        title: 'LG 1254',
        price: 50000,
        description: 'china company',
        img: ['1.jpg', '4.jpg'],
    },
    {
        id: 5,
        title: 'Samsung 3344',
        price: 60000,
        description: 'nORTH KOREA',
        img: ['2.jpg', '4.jpg'],
    }
];

const ShoppingCart = {
    basket: [],
    addItem: function(id) {
        const product = products.find(item => item.id === id);
        if (product) {
            this.basket.push(product);
        }else {
            console.log('item not found')
        }        
    },

    removeItem: function (id) {
        this.basket = this.basket.filter(item => item.id !== id);
    },

    getTotalprice: function () {
        return this.basket.reduce((total, item) => total +  item.price, 0);
    }
};

ShoppingCart.addItem(2);
ShoppingCart.addItem(5);
console.log('korsina', ShoppingCart.basket);

ShoppingCart.removeItem(1);
console.log('posle udalena:', ShoppingCart.basket);
console.log('obshaya stoymost', ShoppingCart.getTotalprice());