var express = require("express");
var {registeruser,LoginUser} = require("../controller/admin"); 
var {viewprogram} = require("../controller/programview")
var{contactinfo}=require("../controller/contact")
var{getprogramlist}=require("../controller/programlist")
var{viewresource}=require("../controller/resourcelist")
var {getPrograms,addProgram}=require("../controller/program")
var {getResource,Addresource}=require("../controller/resource")
var {userquery,queryfetch,queryreply}=require("../controller/manteequery")



var router = express.Router();


router.post("/registeruser", registeruser);
router.post("/loginuser",LoginUser);
router.get("/viewprogram",viewprogram)
router.post("/contactvalue", contactinfo)
router.get("/programlist",getprogramlist)
router.get("/resourcelist", viewresource)
router.get("/getprogram",getPrograms)
router.post("/getprogram",addProgram)
router.get("/getresource",getResource)
router.post("/getresource",Addresource)
router.post("/query",userquery)
router.get("/query",queryfetch)
router.put("/reply/:id",queryreply)

module.exports = router;