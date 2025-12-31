//  Напишите объект book с методами setDetails (устанавливает название и автора) и getDetails (возвращает строку с информацией о книге).  

let book = {
    title: '',
    author: '',

    setDetails: function (newtitle, newauthor) {
        this.title = newtitle;
        this.author = newauthor;
    },

    getDetails: function() {
        return `nazvanie, ${this.title}, avtor ${this.author}`;
    }

};

book.setDetails('learn apple', 'Stif Djobs');
console.log(book.getDetails() );