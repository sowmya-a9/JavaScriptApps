//call method is used to borrow method from another object
const product_info = {
  product_details: function (rating, price) {
    return this.p_id + " " + this.p_name + " " + rating + " " + price;
  },
};
const product = {
  p_id: 1001,
  p_name: "Samsung",
};
console.log(product_info.product_details.call(product, 4.5, 5000));
