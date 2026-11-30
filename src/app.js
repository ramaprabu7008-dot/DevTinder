const express=require("express");
const app=express();
app.get("/user",(req,res)=>{
    res.send({firstname:"John",lastname:"Doe"});
});
app.post("/user",(req,res)=>{
  res.send("post call sucessfull");
});
app.delete("/user",(req,res)=>{
    res.send("delete call sucessfull");
});


app.use("/test",(req,res)=>{
    res.send("hello from the server")
});
app.listen(7777,()=>{
    console.log("server is running on port 7777");
});

