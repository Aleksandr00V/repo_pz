import { Order, CardPayment, CashPayment, CryptoPayment } from './PaymentStrategy';

const order = new Order(new CardPayment());
order.checkout(500);

order.setStrategy(new CashPayment());
order.checkout(200);

order.setStrategy(new CryptoPayment());
order.checkout(1000);