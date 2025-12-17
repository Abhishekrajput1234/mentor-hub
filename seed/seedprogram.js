require('dotenv').config({ path: '../.env' }); // 1 level up

const mongoose = require("mongoose");
const Programlist = require("../Model/programlist"); // correct path

mongoose.connect(process.env.MONGO_URI) // Atlas URI
  .then(async () => {
    const count = await Programlist.countDocuments();

    if (count > 0) {
      console.log("Programs already exist, skipping...");
      return mongoose.connection.close();
    }

    const programs = [
      {
        title: "Startup Founders & Entrepreneurs",
        description: "A mentorship track designed to guide new and early-stage founders in strategy, team-building, product clarity, and growth.",
        type: "Entrepreneurship",
        status: "Active"
      },
      {
        title: "Women Leaders & Entrepreneurs",
        description: "Supportive mentorship for women building businesses, enhancing leadership skills, and growing career confidence.",
        type: "Leadership",
        status: "Active"
      },
      {
        title: "Creatives & Performing Artists",
        description: "Mentorship for singers, dancers, actors, and creators focusing on branding, content strategy, and legal clarity.",
        type: "Creative",
        status: "Active"
      },
      {
        title: "Professionals & Executives",
        description: "Career-oriented guidance for professionals looking to upskill, switch careers, or grow into management roles.",
        type: "Career",
        status: "Active"
      },
      {
        title: "Small Business Owners & Solopreneurs",
        description: "Essential guidance for solo founders and small businesses covering marketing, operations, and business planning.",
        type: "Business",
        status: "Active"
      },
      {
        title: "Creators & Digital Personal Brands",
        description: "A mentorship track for content creators, influencers, and digital brands focusing on monetization and brand building.",
        type: "Digital",
        status: "Active"
      }
    ];

    await Programlist.insertMany(programs);
    console.log("6 Default Programs Inserted Successfully!");

    mongoose.connection.close();
  })
  .catch(err => console.log(err));
  console.log("MONGO_URI:", process.env.MONGO_URI);

