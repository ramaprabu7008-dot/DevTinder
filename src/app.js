const express=require("express");
const app=express();

app.use("/test",(req,res)=>{
    res.send("hello from the server")
});
app.use("/com",(req,res)=>{
  res.send("hello from the com")
});
app.use("/ram",(req,res)=>{
  res.send("hello from the ram")
});

app.listen(7777,()=>{
    console.log("server is running on port 7777");
});
