var programlist=require("../Model/programlist")

const getprogramlist=async(req,res)=>{
    try{
    const programs=await programlist.find();
    res.json(programs);
} catch(err){
    res.status(500).json({error:err.message});
}

}

module.exports={getprogramlist}