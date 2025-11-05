const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const  OrdersSchema = new Schema({
    name: string,
    price: number,
    percent: string,
    isDown: boolean,
});
  

const Orders = mongoose.model("Orders", OrdersSchema);
module.exports = Orders;