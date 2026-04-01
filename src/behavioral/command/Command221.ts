import { Command } from './Command';

export class Command221 {
  private history: Command[] = [];

  run(command: Command): void {
    command.execute();
    this.history.push(command);
  }

  undoLast(): void {
    const command = this.history.pop();
    command?.undo();
  }
  undoAll(): void {
    while (this.history.length) {
        this.history.pop()?.undo();
    }
  }

  
}