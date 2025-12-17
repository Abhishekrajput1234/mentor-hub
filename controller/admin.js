var register =require("../Model/register")


var bcrypt=require("bcrypt")


const registeruser=async(req,res)=>{



    try{
        const{name,email,password,role}=req.body

        var strongpass= await bcrypt.hash(password,10)
    

        const insertdata= await register.create({
            name:name,
            email:email,
            password:strongpass,
            role:role
        })

        if(insertdata){
            res.status(200).json({"message":"Admin registered", success:true})

        }

        else{
                 res.status(200).json({"error":"error in query", success:false})
        }



    }

    catch(msg){
            res.status(500).json({"error":"something went wrong", success:false})

    }
}


    const LoginUser = async(req,res)=>{
        try{

            const{name,password}=req.body;

            var user= await register.findOne({name:name});

            if(user)
                {

                var passhash= await bcrypt.compare(password,user.password);
                if(passhash)
                {
                    res.status(200).json({"message":"Right password",success:true})
                }

                else{
                       res.status(400).json({"error":"check user or password",success:false})
                }
            }
              
            

            else{
                res.status(400).json({"error":"check user or password",success:false})
            }

        }

        catch(error){
            res.status(500).json({"error":"something went wrong",success:false})

        }
    }

module.exports={registeruser,LoginUser}