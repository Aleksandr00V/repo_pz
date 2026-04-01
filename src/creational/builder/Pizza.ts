export class Pizza {
    size: string = '';
    crust: string = '';
    cheese: boolean = false;
    pepperoni: boolean = false;
    mushrooms: boolean = false;

    toString(): string {
        return `Pizza [${this.size}, ${this.crust} crust, cheese: ${this.cheese}, pepperoni: ${this.pepperoni}, mushrooms: ${this.mushrooms}]`;
    }
}

export class PizzaBuilder {
    private pizza: Pizza = new Pizza();

    setSize(size: string): this {
        this.pizza.size = size;
        return this;
    }

    setCrust(crust: string): this {
        this.pizza.crust = crust;
        return this;
    }

    addCheese(): this {
        this.pizza.cheese = true;
        return this;
    }

    addPepperoni(): this {
        this.pizza.pepperoni = true;
        return this;
    }

    addMushrooms(): this {
        this.pizza.mushrooms = true;
        return this;
    }

    build(): Pizza {
        return this.pizza;
    }
}