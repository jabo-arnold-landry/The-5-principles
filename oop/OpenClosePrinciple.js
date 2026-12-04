class House {
  constructor(floor = 0) {
    this.floor = floor;
  }

  room1() {}
  kitchen() {}
  backYard() {}

  //let's practice my observation to see where it takes us (ocp anti-pattern example)

  roomWith2MoreSpace() {}
  jacuzzi() {}
  balcony() {}
}

const normalHouse = new House();
const ricPeopleApartment = new House();
ricPeopleApartment.backYard();
ricPeopleApartment.jacuzzi();
ricPeopleApartment.roomWith2MoreSpace();

/*
What if I want a commercial building from what I have would I need to restructure everything ?,
so commercial buildings will have many floors right, but what if we need more than one room  is it okay to add a method for room 2, I think that's okay ?

but a given floor can have all the same properties even more of the normal house, so the real question is if we only have a house if we need an apartment will it require to restructure our house to fit requirements of an apartment

=> My intuition is telling me that this a good example of an open/close principle, instead of modifying our house structure we can extend it to apartment and then in the apartment class we add more properties so the house remains the same structure
*/

//correction of the ocp anti-pattern
class ApartmentForRichPeople extends House {
  constructor() {
    super(3);
  }
  room1() {}
  kitchen() {}
  jacuzzi() {}
  balcony() {}
}
