class Pizza{
    size: string;
    crust: string;
    cheese: boolean;
    pepperoni: boolean;
    mushrooms: boolean;

    constructor(
        size: string,
        crust: string,
        cheese: boolean,
        pepperoni: boolean,
        mushrooms: boolean
        ) {
        this.size = size;
        this.crust = crust;
        this.cheese = cheese;
        this.pepperoni = pepperoni;
        this.mushrooms = mushrooms;
        }

        toString(): string {
            return `Pizza [${this.size}, ${this.crust} crust, cheese: ${this.cheese}, pepperoni: ${this.pepperoni}, mushrooms: ${this.mushrooms}]`;
        }
}

const pizza1 = new Pizza('Large', 'Thin', true, true, false);
console.log(pizza1.toString());