const mongoose = require("mongoose");
const Order = require("./models/Order");

async function seed() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/dashboardDB");

    console.log("MongoDB bağlandı ✅");

    await Order.create({
      customer_name: "Ozan",
      total_amount: 1500,
      status: "pending",
    });

    await Order.create({
      customer_name: "Ahmet",
      total_amount: 2500,
      status: "shipped",
    });

    await Order.create({
      customer_name: "Mehmet",
      total_amount: 3200,
      status: "delivered",
    });

    console.log("Veriler eklendi ✅");
    process.exit();
  } catch (err) {
    console.log(err);
  }
}

seed();