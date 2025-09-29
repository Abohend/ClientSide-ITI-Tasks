function Parent(name, age) {
    this.name = name;
    this.age = age;
}

parent.prototype.sayHi = function () {
    console.log(`HI ${this.name}`);
}

function Son(name, age, gender) {
    Parent.call(this, name, age);
    this.gender = gender;
}

Son.prototype = Object.create(Parent.prototype) // son now has sayHi

let son = Son("Mohamed", 24, "male")

son.sayHi(); // proved