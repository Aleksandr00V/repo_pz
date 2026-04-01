import { Observer } from './Observer';

export class EventEmitter {
    private observers: Observer[] = [];

    subscribe(observer: Observer): void {
        this.observers.push(observer);
    }

    unsubscribe(observer: Observer): void {
        this.observers = this.observers.filter(o => o !== observer);
    }

    notify(event: string): void {
        this.observers.forEach(o => o.update(event));
    }
}
