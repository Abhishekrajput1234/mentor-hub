var mongoose=require("mongoose")

 const data=new mongoose.Schema({
    name:{type:String,require},
    email:{type:String,require},
    password:{type:String,require},
    role:{type:String,require},
 })


 module.exports=mongoose.model("register",data)



 

