class Order{
    private paymentType: string;

    constructor(paymentType: string) {
        this.paymentType = paymentType;
    }

    checkout(amount: number): void {
        if (this.paymentType === 'credit_card') {
            console.log(`Оплата ${amount} грн. кредитною карткою`);
        } else if (this.paymentType === 'paypal') {
            console.log(`Оплата ${amount} грн. через PayPal`);
        } else {
            console.log(`Невідомий тип оплати: ${this.paymentType}`);
        }
    }
}

const order1 = new Order('credit_card');
order1.checkout(100);

const order2 = new Order('paypal');
order2.checkout(200);

const order3 = new Order('bitcoin');
order3.checkout(300);

