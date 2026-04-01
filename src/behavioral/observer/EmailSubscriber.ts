import { Observer } from './Observer';

export class EmailSubscriber implements Observer {
    constructor(private name: string) {}

    update(event: string): void {
        console.log(`📧 ${this.name} отримав email: ${event}`);
    }
}
