var mongoose=require("mongoose")

const resourceschema= new mongoose.Schema({
    title:{type:String, require:true},
    link:{type:String, require:true}

})

module.exports= mongoose.model("Resource",resourceschema)