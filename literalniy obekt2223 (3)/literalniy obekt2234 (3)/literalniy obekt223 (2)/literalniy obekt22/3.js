// 11. Создайте объект bankAccount с методами deposit (увеличивает баланс), withdraw (уменьшает баланс, если достаточно средств), и getBalance.  

const bankAccount = {
    accountHolder: 'Tom Watson',
    balance: 2000,
    deposit(amount) {
        this.balance += amount;
        console.log(`Deposit $${amount}. New balance: $${this.balance}.`); 
    },
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance = amount;
            console.log(`Withdrew $${amount}. New balance: $${this.balance}.`);
        } 
    }
};

bankAccount.deposit(500);
bankAccount.withdraw(300);
bankAccount.withdraw(3000);