const express=require("express");
const app=express();

app.get("/",(req,res)=>{
    res.send("cicd pipeline project");
})

app.listen(3000,()=>{
    console.log("serever listening on port 3000");
})