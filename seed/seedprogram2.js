require('dotenv').config({ path: '../.env' }); // 1 level up
var mongoose = require("mongoose");
var Program = require("../Model/program");

mongoose.connect(process.env.MONGO_URI) // Atlas URI
  .then(async () => {

    const count = await Program.countDocuments();

    if (count > 0) {
      console.log("Programs already exist, skipping...");
      return mongoose.connection.close();
    }

    const programs = [
      { name: "Startup Founders & Entrepreneurs", description: "Grow your startup skills" },
      { name: "Women Leaders & Entrepreneurs", description: "Empower women leaders" },
      { name: "Creatives & Performing Artists", description: "Enhance creative talent" },
      { name: "Professionals & Executives", description: "Professional growth programs" },
      { name: "Small Business Owners & Solopreneurs", description: "Business development skills" },
      { name: "Creators & Digital Personal Brands", description: "Build online presence" }
    ];

    await Program.insertMany(programs);
    console.log("6 programs inserted successfully");

    mongoose.connection.close();
  })
  .catch(err => console.log(err));
