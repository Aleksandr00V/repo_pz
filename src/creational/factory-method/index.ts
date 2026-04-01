import { EmailFactory, FiveGFactory, SMSFactory } from './NotificationFactory';

const emailFactory = new EmailFactory();
emailFactory.notify('Ваш акаунт підтверджено!');

const smsFactory = new SMSFactory();
smsFactory.notify('Ваш код: 1234');


const fiveGFactory = new FiveGFactory();
fiveGFactory.notify('5G: Нове відео вийшло!');


emailFactory.notify('Нове відео вийшло!');