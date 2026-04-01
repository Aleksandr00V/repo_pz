import { Observer } from './Observer';

export class SMSSubscriber implements Observer {
    constructor(private name: string) {}

    update(event: string): void {
        console.log(` ${this.name} отримав SMS: ${event}`);
    }
}
