class Engine {
    constructor(type, horsePower) {
        this.type = type;
        this.horsePower = horsePower;
    }

    getInfo() {
        return this.type + " " + this.horsePower + "HP";
    }
}

class Seats {
    constructor(material, count) {
        this.material = material;
        this.count = count;
    }

    getInfo() {
        return this.material + " x" + this.count;
    }
}

class Doors {
    constructor(count) {
        this.count = count;
    }

    getInfo() {
        return this.count + " doors";
    }
}

class Multimedia {
    constructor(screenSize, bluetooth) {
        this.screenSize = screenSize;
        this.bluetooth = bluetooth;
    }

    getInfo() {
        return this.screenSize + " inch screen";
    }
}

class Suspension {
    constructor(type) {
        this.type = type;
    }

    getInfo() {
        return this.type;
    }
}

class ElectricalSystem {
    constructor(batteryType) {
        this.batteryType = batteryType;
    }

    getInfo() {
        return this.batteryType;
    }
}



class Car {

    constructor(
        id,
        engine,
        seats,
        doors,
        multimedia,
        suspension,
        electricalSystem
    ) {

        this.id = id;

        this.engine = engine;
        this.seats = seats;
        this.doors = doors;
        this.multimedia = multimedia;
        this.suspension = suspension;
        this.electricalSystem = electricalSystem;
    }

    getDetails() {

        console.log("\nCar #" + this.id);

        console.log("Engine: " + this.engine.getInfo());
        console.log("Seats: " + this.seats.getInfo());
        console.log("Doors: " + this.doors.getInfo());
        console.log("Multimedia: " + this.multimedia.getInfo());
        console.log("Suspension: " + this.suspension.getInfo());
        console.log("Battery: " + this.electricalSystem.getInfo());
    }
}



class CarFactory {

    static instance = null;

    constructor() {

        if (CarFactory.instance != null) {
            return CarFactory.instance;
        }

        this.carsProduced = [];
        this.nextId = 1;

        CarFactory.instance = this;
    }

    static getInstance() {

        if (CarFactory.instance == null) {
            CarFactory.instance = new CarFactory();
        }

        return CarFactory.instance;
    }

    createCar(options) {

        let engine;
        let seats;
        let doors;
        let multimedia;
        let suspension;
        let electricalSystem;

      
        engine = new Engine("Standard", 150);
        seats = new Seats("Fabric", 5);
        doors = new Doors(4);
        multimedia = new Multimedia(8, false);
        suspension = new Suspension("Standard");
        electricalSystem = new ElectricalSystem("Lead Acid");

       

        if (options.engine) {
            engine = options.engine;
        }

        if (options.seats) {
            seats = options.seats;
        }

        if (options.doors) {
            doors = options.doors;
        }

        if (options.multimedia) {
            multimedia = options.multimedia;
        }

        if (options.suspension) {
            suspension = options.suspension;
        }

        if (options.electricalSystem) {
            electricalSystem = options.electricalSystem;
        }

        const car = new Car(
            this.nextId,
            engine,
            seats,
            doors,
            multimedia,
            suspension,
            electricalSystem
        );

        this.nextId++;

        this.carsProduced.push(car);

        return car;
    }

    getCarCount() {
        return this.carsProduced.length;
    }

    getAllCars() {
        return this.carsProduced;
    }
}



const factory1 = CarFactory.getInstance();
const factory2 = CarFactory.getInstance();

console.log(factory1 === factory2);


const car1 = factory1.createCar({});



const car2 = factory1.createCar({

    engine: new Engine("V8", 500),

    seats: new Seats("Leather", 2),

    multimedia: new Multimedia(15, true),

    suspension: new Suspension("Sport"),

    electricalSystem: new ElectricalSystem("Lithium")
});

car1.getDetails();

car2.getDetails();

console.log("\nCars Produced:");
console.log(factory1.getCarCount());