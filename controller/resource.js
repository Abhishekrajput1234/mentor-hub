var resource=require("../Model/resource")

const getResource= async (req,res)=>{
    try{
        const resources= await resource.find()
        res.json(resources)

    } catch(err){
        res.status(500).json({error:err.message})

    }

}


const Addresource = async (req, res) => {
  try {
    const newResource = new resource({
      title: req.body.title,     // ✔ सही field name
      link: req.body.link        // ✔ सही field name
    });

    const saved = await newResource.save();

    res.json({
      message: "Resource added successfully",
      resource: saved,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports={getResource,Addresource}

