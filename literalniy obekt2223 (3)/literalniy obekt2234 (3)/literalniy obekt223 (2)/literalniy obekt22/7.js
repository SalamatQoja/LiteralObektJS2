// 8. Создайте объект student с методами setGrades (устанавливает массив оценок), averageGrade (вычисляет средний балл), и addGrade (добавляет новую оценку).  

let Student = {
    name: 'Tom',
    grade: [],
    setGrades () {
        this.grade = [3,4,5,7]
        return `ustanovlivaet otsenka ${this.grade}`;
        
    },

    averagegrade: function () {
        let sum = this.grade.reduce((a,b) => {
            return a + b;
        }, 0);
        let result = sum / this.grade.length;
            console.log('Vichislit sredniy ball', result);
    },

    addGrade (ll) {
        delete this.grade;
        
        return this.grade;
       
    }
};

let result = Student;

console.log(result.setGrades('ustanovit massiv otsenki,') );
console.log(result.averagegrade('vich'));
console.log(result.addGrade('d;l'));