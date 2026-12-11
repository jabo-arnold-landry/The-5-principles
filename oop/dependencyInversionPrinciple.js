/*
Generally this principle is applied when we don't want higher class to depend on their method implementation,
we want to be able to change the implementation behavior without ever needing to touch the base class or higher class
 */

//example of an anti-pattern for dependency inversion principle

class House {
  constructor() {
    this.lights = new HouseLights("green");
  }
  turnOnLights() {
    return this.lights.configureLights();
  }
}

class HouseLights {
  constructor(color) {
    this.color = color;
  }
  configureLights() {
    //here do all the sort of staff to make the lights work
    return this.color;
  }
}

const myHouse = new House();
console.log(myHouse.turnOnLights());

/*
From the above snippet, the `House` class directly instantiates the `HouseLights` class. This is not inherently bad, but it creates a tight coupling between `House` and a specific lighting implementation.

The issue appears when we want to replace `HouseLights` with another implementation such as `SmartLights` or `LedLights`. To make that change, we would have to modify the `House` class even though nothing about the business responsibility of a house has changed. The only thing that changed is the lighting implementation.

This indicates that `House` is depending on a concrete implementation rather than an abstraction. As a result, implementation changes leak into the high-level class.

In general, when a change is not related to a class's own responsibility, that class should ideally not need to be modified. A class that consumes another module should care about the behavior or contract it requires, not about how that behavior is implemented.

The Dependency Inversion Principle addresses this by encouraging high-level modules to depend on abstractions rather than concrete implementations. This allows implementations to be replaced, extended, or modified without forcing changes in the classes that consume them, as long as the abstraction's contract remains unchanged.
*/

//the correction would be to pass the lighting class when initiating new `House` class without having to use directly inside
//`House`class it self and another tip I learned is that passing the class inside of instating it directly is DI(Dependency injection), which helps in preventing tight coupling and makes classes easy to test

class HouseTheCorrectVersion {
  constructor(lightingTechnology) {
    this.lights = lightingTechnology;
  }
  turnOnLights() {
    return this.lights.configureLights();
  }
}

class HouseLightsCorrectVersion {
  constructor(color) {
    this.color = color;
  }
  configureLights() {
    //here do all the sort of staff to make the lights work
    return this.color;
  }
}

const houseLighting = new HouseLightsCorrectVersion("red");
const myHouseTheCorrectVersion = new HouseTheCorrectVersion(houseLighting);
console.log(myHouseTheCorrectVersion.turnOnLights());
