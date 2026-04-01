import { PizzaBuilder } from './Pizza';

const pizza1 = new PizzaBuilder()
    .setSize('Середня')
    .setCrust('Без сира')
    .addCheese()
    .addPepperoni()
    .build();

console.log(pizza1.toString());

const pizza2 = new PizzaBuilder()
    .setSize('Маленька')
    .setCrust('З сиром')
    .addMushrooms()
    .build();

console.log(pizza2.toString());