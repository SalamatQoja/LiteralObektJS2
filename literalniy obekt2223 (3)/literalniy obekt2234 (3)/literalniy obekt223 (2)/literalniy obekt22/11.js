let counter = {
    number1: 3,
    inkerment: function () {
        this.number1++;
        return `inkrement ${this.number1}`;
        
    },

    decrement: function () {
        this.number1--;
        return `decrement ${this.number1}`;
    },

    reset: function () {
        return `izmenit chetchik ${(3 * this.number1++)}`;
               
            
    }
};

let result = counter;

console.log(result.inkerment() );
console.log(result.decrement() );
console.log(result.reset());
