import { Command } from './Command';
import { Receiver } from './Receiver';

// Конкретна команда "Увімкнути"
export class TurnOnCommand implements Command {
    constructor(private receiver: Receiver) {}
    execute(): void { this.receiver.action(); }
    undo(): void    { this.receiver.undoAction(); }
}
