// sozdayte literalniy obekt user s metodami greet vivodit privetstve imenem i updateName izmenit polzovatel imena

const user = {
    updateName: 'Nicole SHerzinger',
    age: 40,
    greet() {
        console.log(user.updateName = 'Rihanna');
    },
};

user.greet();