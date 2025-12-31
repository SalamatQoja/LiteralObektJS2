let products = [
    {
        id: 1,
        title: 'samsung',
        price: 3000,
        description: 'North Korea'
    },
    {
        id: 2,
        title: 'LG',
        price: 2000,
        description: 'China'
    },
    {
        
        id: 3,
        title: 'shivaki',
        price: 2000,
        description: 'China'
    }
];

function addItem (item) {
    let basket = products.filter((product) => product.title == item);
    

    return basket;

};


console.log(addItem('samsung'));
console.log(addItem('LG'));




