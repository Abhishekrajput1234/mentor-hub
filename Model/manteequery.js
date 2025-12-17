var mongoose=require("mongoose");

const questionschema= new mongoose.Schema({

    question:{type:String, required:true},
    reply:{type:String, dafault:""},
      createdAt: {
        type: Date,
        default: Date.now
  }

});

module.exports= mongoose.model("Query",questionschema)