import { Receiver } from './Receiver';
import { ConcreteCommand } from './ConcreteCommand';
import { Invoker } from './Invoker';
import { Command221 } from './Command221';  

const receiver = new Receiver();
const command = new ConcreteCommand(receiver);
const invoker = new Invoker();

const command2 = new ConcreteCommand(receiver);
const command3 = new ConcreteCommand(receiver);

invoker.run(command);
invoker.run(command2);
invoker.run(command3);

console.log('--- undoLast ---');
invoker.undoLast();     // скасовує тільки останню

console.log('--- undoAll ---');
invoker.undoAll();      // скасовує решту (command і command2)


console.log('--- Command221 ---');

const command221 = new Command221();
command221.run(command);
command221.undoLast();






