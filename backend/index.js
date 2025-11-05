require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const Holding = require("./models/Holdingmodel");
const Positions = require("./models/Positionmodel");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
app.use(bodyParser.json());
app.use(cors());
const PORT = process.env.PORT || 3000;  
const mongoURL = process.env.MONGO_URL;

// app.get("/addposition", async (req, res) => {
//   let tempposition = [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];

//    tempposition.forEach( (PositionData) => {
//     let positions = new Positions({
//         product: PositionData.product,
//         name: PositionData.name,
//         qty: PositionData.qty,
//         avg: PositionData.avg,
//         price: PositionData.price,
//         net: PositionData.net,
//         day: PositionData.day,
//         isLoss: PositionData.isLoss,
//     });
//     positions.save();
   
//     });
//     res.send("Holdings added successfully")

// });
app.get("/allholding", async (req, res) => {
    const allHoldings =  await Holding.find({});
    res.json(allHoldings);
});

app.get("/allpositions", async (req, res) => {
    const allPositions =  await Positions.find({});
    res.json(allPositions);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  mongoose.connect(mongoURL);
  console.log("Connected to MongoDB");
});
