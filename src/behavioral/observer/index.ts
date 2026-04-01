import { EventEmitter } from './EventEmitter';
import { EmailSubscriber } from './EmailSubscriber';
import { SMSSubscriber } from './SMSSubscriber';

const channel = new EventEmitter();

const user1 = new EmailSubscriber('Олег');
const user2 = new SMSSubscriber('Марія');
const user3 = new EmailSubscriber('Іван');

channel.subscribe(user1);
channel.subscribe(user2);
channel.subscribe(user3);

channel.notify('Нове відео вийшло!');

console.log('--- Іван відписався ---');
channel.unsubscribe(user3);

channel.notify('Ще одне відео!');