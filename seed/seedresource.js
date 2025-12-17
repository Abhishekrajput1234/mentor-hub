require('dotenv').config({ path: '../.env' }); // 1 level up
var mongoose = require("mongoose");
var Resource=require("../Model/resource")


mongoose.connect(process.env.MONGO_URI) // Atlas URI
  .then(async () => {

    const count = await Resource.countDocuments();

    if (count > 0) {
      console.log("Resources already exist, skipping...");
      return mongoose.connection.close();
    }

    const resources = [
      { title: "Startup Guide PDF", link: "https://example.com/startup.pdf" },
      { title: "Motivation Video", link: "https://youtube.com/example" }
    ];

    await Resource.insertMany(resources);
    console.log("Default resources inserted successfully!");

    mongoose.connection.close();
  })
  .catch(err => console.log(err));
