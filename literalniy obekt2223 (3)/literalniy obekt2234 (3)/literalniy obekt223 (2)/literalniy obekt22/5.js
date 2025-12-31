// 12. Реализуйте объект rectangle с методами setDimensions (устанавливает длину и ширину), getArea (вычисляет площадь), и getPerimeter (вычисляет периметр).  

function Restangle(width, height) {
    this.width = width;
    this.height = height;

    this.setDimensions = function () {
        return  this.width *  this.height;
    }

    this.getArea = function(){
        return 2 * this.width + this.height;
    }    
};

let result = new Restangle(Restangl);
result.Restangle(5, 10);

console.log(result.getArea);
console.log(result.setDimensions);

// function Restangle(width, height) {
//     setDimensions(width, height) {
//         this.width = width;
//         this.height = height;
//     },

//     getArea() {
//         return this.width * this.height;
//     },

//     getPerimetr() {
//         return 2 * (this.width + this.height);
//     }
// };

// let rect = new Restangle(Restangle);
// rect.setDimensions(5 * 10);

// console.log('ploshad:', rect.getArea() );
// console.log('perimetr:', rect.getPerimetr() );