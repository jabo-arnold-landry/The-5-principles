/*
Generally this principle is applied when we don't want higher class to depend on their method implementation,
we want to be able to change the implementation behavior without ever needing to touch the base class or higher class
 */

//example of an anti-pattern for dependency inversion principle

class House {
  constructor() {
    this.lights = new HouseLights("red");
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


