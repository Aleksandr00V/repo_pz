export interface PaymentStrategy {
    pay(amount: number): void;
}

export class CardPayment implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`💳 Оплата карткою: ${amount} грн`);
    }
}

export class CashPayment implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`💵 Оплата готівкою: ${amount} грн`);
    }
}

export class CryptoPayment implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`🪙 Оплата криптою: ${amount} грн`);
    }
}

export class Order {
    private strategy: PaymentStrategy;

    constructor(strategy: PaymentStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: PaymentStrategy): void {
        this.strategy = strategy;
    }

    checkout(amount: number): void {
        this.strategy.pay(amount);
    }
}