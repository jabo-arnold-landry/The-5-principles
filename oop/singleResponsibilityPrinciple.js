class Restaurant {
  constructor(order) {
    this.order = order;
    this.price = 0;
  }

  placeOrder() {
    //calculate order amount
    this.price = calculateOrderPrice(this.order);

    const filledOrder = this.order
      ? "You will have " +
        this.order +
        " " +
        "and you will have to pay " +
        "" +
        this.price
      : "";

    //processing the order in the kitchen
    preparingOrder(filledOrder);

    //order payment
    return orderPayment(this.price);
  }
}

function calculateOrderPrice(order) {
  const orderList = {
    meat: 40,
    bread: 20,
    rice: 30,
    chips: 4,
  };
  const price = orderList[order.toLowerCase()];
  return price;
}

function preparingOrder(order) {
  return order ? "The food is ready!" : "";
}

function orderPayment(price) {
  if (!price) {
    return "T order was not completed";
  }
  return `Final amount is $${price}, Thanks for dinning with us!`;
}

const kijumbaRestaurant = new Restaurant("RICE");

//order flow
console.log(kijumbaRestaurant.placeOrder());

