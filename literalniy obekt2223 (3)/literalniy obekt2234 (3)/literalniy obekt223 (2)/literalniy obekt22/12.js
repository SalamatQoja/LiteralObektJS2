
let dictionar = [
    'Woman',
    'red',
    'Common', 
    'seel', 'pokupat',
    'Shoes', 'da',
    'Banana', 'banan'
];

let translyator = {
    dictionary: [],
    addTranslyation: function(word, translatyion) {
        this.dictionary[word] = translatyion;
    },

    translate: function (word) {
        if (this.dictionary.hasOwnProperty(word)) {
            return this.dictionary[word]
        } else {
            return `slovo '${word}' o otsutsvuyet s slovare.`;
        }
    },

    listWords: function () {
        return Object.keys(this.dictionary);
    
    }
};

translyator.addTranslyation('privet', 'hello');
translyator.addTranslyation('mir', 'world');
translyator.addTranslyation('woman', 'jenshina');

console.log(translyator.translate('privet') );
console.log(translyator.translate('red') );
console.log(translyator.listWords() );