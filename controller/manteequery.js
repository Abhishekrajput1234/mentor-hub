var Query= require("../Model/manteequery")

const userquery=async(req,res)=>{
    try{

     const newQuestion = new Query({
      question: req.body.question,
    })
    
    await newQuestion.save();

    res.json({message: "your question saved"})

    } catch(error){
        res.status(500).json({message:"error.message"})

    }
}

//query fetch

const queryfetch=async(req,res)=>{
    try{

        const questions=await Query.find()
        res.json(questions)

    }catch(err){
        res.status(500).json({err:err.message})

    }

}

// query reply

const queryreply= async(req,res)=>{
    try{

       const { id } = req.params;
    const { reply } = req.body;

    
    const updated = await Query.findByIdAndUpdate(
      id,
      { reply },
      { new: true }
    );

    if(updated){
        res.status(200).json({message:"Reply saved",updated})
    }

    else{
        res.status(200).json({message:"not found"})
    }

    } catch(err){
        res.status(500).json({message:err.message})

    }
}
    

module.exports={userquery,queryfetch,queryreply}