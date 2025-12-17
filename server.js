require("dotenv").config();

var express=require("express")
var mongoose=require("mongoose")
var db = require ("./db/db")
var router=require("./Router/router")
var bodyparser=require("body-parser")
var cors=require("cors")


const app= express();

app.use(cors());
app.use(bodyparser.json());


app.use("/",router)


app.listen(7838,()=>{
    console.log("port run with 7838 number")
});