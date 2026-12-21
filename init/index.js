const express= require("express");
const app = express();
const mongoose = require("mongoose");
const Listing= require("../models/listing.js");
const initData = require("./data.js");
main()
   .then(res => console.log("connection successful"))
   .catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/AluravX');
}
const initDb =async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>{
        return {...obj, owner: "6b1a0cf48482faa26ace6a41"}; // Replace with actual user ID
    });
    // await Listing.insertMany(initData.data)
    console.log("data was initialized");
};
initDb();
