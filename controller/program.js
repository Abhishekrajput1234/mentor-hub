var program=require("../Model/program")




// get all program

const getPrograms = async (req, res) => {
  try {
    const programs = await program.find();
    res.json(programs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


//add new program

const addProgram = async (req, res) => {
  try {
    const newProgram = new program({
      name: req.body.name,
      description: req.body.description,
    });

    const saved = await newProgram.save();

    res.json({
      message: "Program added successfully",
      program: saved,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports={getPrograms,addProgram}