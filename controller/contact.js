var contactview= require("../Model/contact")

var contactinfo=async(req,res)=>{
   
    try{
         const{name,email,message}=req.body

         let insert= await contactview.create({
            name:name,
            email:email,
            message:message
         })

        if(insert){
            res.status(200).json({"message":"data inserted", success:true})
        } 

        else{
            res.status(200).json({"message":"error in query", success:false})
        }

        

    }

    catch(err){

        res.status(500).json({"message":"something went wrong", success:false})

    }
}

module.exports={contactinfo}