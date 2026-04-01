import { Notification, SMSNotification } from './Notification';
import { EmailNotification } from './EmailNotification';
import { FiveGNotification } from './fiveg';

export abstract class NotificationFactory {
    abstract createNotification(): Notification;

    notify(message: string): void {
        const notification = this.createNotification();
        notification.send(message);
    }
}

export class EmailFactory extends NotificationFactory {
    createNotification(): Notification {
        return new EmailNotification();
    }
}

export class SMSFactory extends NotificationFactory {
    createNotification(): Notification {
        return new SMSNotification();
    }
}

export class FiveGFactory extends NotificationFactory {
    createNotification(): Notification {
        return new FiveGNotification();
    }
}

