// class Person {
//     static serialNumber = 34;

// constructor(name, age) {
//     this.name = name;
//     this.age = age;
// }

// introduce() {
//     console.log(`My name is ${this.name} and I am ${this.age}`);
// }

// greet() {
//     console.log("Hi, How do you do?");
// }

// static help() {
//     console.log("I am person class, how can I help you?")
//    }
// }

// const person1 = new Person("Frank",  77);
// const person2 = new Person("nick", 88);
// const person3 = new Person("Frank",  74);

// person1.greet();
// person1.introduce();
// person3.introduce();

//Practice

 class Car {
    constructor(model, color) {
        this.model = model;
        this.color = color;
    }

    introduce() {
        console.log(`this is ${this.model} and the color is ${this.color}`);
    }

    greet() {
        console.log('This is electric car')
    };

 }

 const Car1 = new Car("tesla", "black");
 const Car2 = new Car("nexia", "silver");
 const Car3 = new Car("Porse", "pink");

 Car1.greet();
 Car2.introduce();
