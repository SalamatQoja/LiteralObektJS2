 // 2. Реализуйте объект calculator с методами add, subtract, multiply и divide. Методы принимают два числа и выполняют соответствующую операцию.  е объект calculator с методами add, subtract, multiply и divide. Методы принимают два числа и выполняют соответствующую операцию.  

const calculyator = {
    num: 3,
    num2: 4,
    add () {
        return this.num + this.num2;
    },

    subtract () {
        return this.num - this.num2; 
    },

    multiply () {
        return this.num * this.num2;
    },

    divide () {
        return this.num / this.num2;
    }
};

let result = calculyator;

console.log(result.add() );
console.log(result.subtract() );
console.log(result.multiply( ) );
console.log(result.divide() );