const mongoose = require("mongoose");
require("dotenv").config()
async function dbConnect(){

    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Database Successfully Connected");
}

module.exports = dbConnect;