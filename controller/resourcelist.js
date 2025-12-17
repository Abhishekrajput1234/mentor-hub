var mongoose = require("mongoose");

    const resources = [
      { 
        title: "Startup Guide PDF",
        type: "link",
        link: "https://example.com/startup.pdf",
        programId: "674f8f8a12ab45cde9991122"
      },
      { 
        title: "Motivation Video",
        type: "link",
        link: "https://youtube.com/example",
        programId: "674f8f8a12ab45cde9991122"
      }
    ];

    const viewresource=(req,res)=>{
        res.json(resources)

    }

    module.exports={viewresource}

   
