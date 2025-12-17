var mongoose=require("mongoose")

var data = new mongoose.Schema({
    name:{type:String, require:true},
    email:{type:String, require:true},
    message:{type:String, require:true}
})

module.exports=mongoose.model("contactview",data)