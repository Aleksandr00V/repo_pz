import { Command } from './Command';
import { Receiver } from './Receiver';

export class ConcreteCommand implements Command {
  // команда

  constructor(private receiver: Receiver) {}

  execute(): void {
    this.receiver.action();
  }

  undo(): void {
    this.receiver.undoAction();
  }
}
