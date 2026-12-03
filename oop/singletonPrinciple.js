class Restaurant {
  constructor(order) {
    this.order = order;
    this.price = 0;
  }

  receiveOrder() {
    const orderList = {
      meat: 40,
      bread: 20,
      rice: 30,
      chips: 4,
    };

    //calculate order amount
    this.price =
      orderList[this.order[0].toLowerCase()] +
      " " +
      orderList[this.order[1].toLowerCase()];
    return this.order
      ? "You will have " +
          this.order +
          " " +
          "and you will have to pay " +
          "" +
          this.price
      : "";
  }

  //preparing meal
  preparingOrder() {
    return this.receiveOrder() ? "The food is ready!" : "";
  }
  //process payment and receive order

  PaymentAndOrderProcessing() {
    if (this.preparingOrder && !this.price) {
      return "the order is not ready yet!";
    }
    return `pay $${this.price} thank you for shopping with us`;
  }
}

const kijumbaRestaurant = new Restaurant(["RICE", "meat"]);

//order flow
console.log(kijumbaRestaurant.receiveOrder());
console.log(kijumbaRestaurant.preparingOrder());
console.log(kijumbaRestaurant.PaymentAndOrderProcessing());
