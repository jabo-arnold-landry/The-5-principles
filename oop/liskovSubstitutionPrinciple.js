/*
So the overall idea behind this liskov substitution principle is that the child class method should work perfectly when they are replacing the same method call from the parent, when the parent is removed from the equation and use the same child that inherit it.

In short it means that, if class C is derived or a child of class A, it means all the method of class A should work well when replaced with class C
*/

// let's start with an anti-pattern in order for us to understand the use liskov substitution principle

class House {
  constructor(floor = 0) {
    this.floor = floor;
  }

  room1() {}
  kitchen() {}
  backYard() {
    return "this my backyard, it has 400km square feet basic for a simple house!";
  }
}

class MiApartment extends House {
  backYard() {
    throw new Error("We don't allow backyards here");
  }
}

//correction
class BackyardForBigPlaces {
  parking() {
    return "These one are from 2000 km square and above!";
  }
}
class ApartmentForRichPeople extends BackyardForBigPlaces {
  constructor() {
    super(3);
  }

  jacuzzi() {}

  balcony() {
    return "this a balcony";
  }
}

class CommercialBuilding extends BackyardForBigPlaces {
  parking() {
    return "this is parking";
  }
}

const myHome = new House();
const myAppartment = new ApartmentForRichPeople();
const commercial = new CommercialBuilding();
// console.log(myHome.backYard());
console.log(myAppartment.parking());
console.log(commercial.parking());
