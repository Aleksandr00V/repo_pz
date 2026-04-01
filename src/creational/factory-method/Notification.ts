export abstract class Notification {
    abstract send(message: string): void;
}



export class SMSNotification extends Notification {
    send(message: string): void {
        console.log(`SMS: ${message}`);
    }
}

