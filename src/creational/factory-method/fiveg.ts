import { Notification } from './Notification';


export class FiveGNotification extends Notification {
    send(message: string): void {
        console.log(`5G: ${message}`);
    }
}